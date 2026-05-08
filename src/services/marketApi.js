/**
 * marketApi.js — Yahoo Finance via allorigins proxy
 * Sin API key, sin límites, soporta índices (^DJI, ^GSPC, etc.)
 */

const PROXY = 'https://query1.finance.yahoo.com/v8/finance/chart/'
const CORS  = 'https://api.allorigins.win/get?url='

const cache = new Map()
const CACHE_TTL = 3 * 60 * 1000 // 3 minutos

function getCached(k) {
  const e = cache.get(k)
  if (!e) return null
  if (Date.now() - e.ts > CACHE_TTL) { cache.delete(k); return null }
  return e.data
}
function setCache(k, d) { cache.set(k, { data: d, ts: Date.now() }) }

function fmt(n, decimals = 2) {
  if (n == null || isNaN(n)) return '—'
  return n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
}
function fmtVol(v) {
  if (!v || isNaN(v)) return '—'
  if (v >= 1e9) return (v / 1e9).toFixed(1) + 'B'
  if (v >= 1e6) return (v / 1e6).toFixed(1) + 'M'
  if (v >= 1e3) return (v / 1e3).toFixed(0) + 'K'
  return String(v)
}

/**
 * Obtiene cotización actual de un símbolo
 * @returns {{ val, chg, pct, up, max, min, vol, price, change, changePercent } | null}
 */
export async function fetchQuote(symbol) {
  const key = `quote_${symbol}`
  const cached = getCached(key)
  if (cached) return cached

  try {
    const yahooUrl = encodeURIComponent(`${PROXY}${encodeURIComponent(symbol)}?interval=1d&range=1d`)
    const res = await fetch(`${CORS}${yahooUrl}`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const wrapper = await res.json()
    const json = JSON.parse(wrapper.contents)

    const meta = json?.chart?.result?.[0]?.meta
    if (!meta) return null

    const price      = meta.regularMarketPrice
    const prevClose  = meta.chartPreviousClose || meta.previousClose
    const change     = price - prevClose
    const changePct  = (change / prevClose) * 100
    const high       = meta.regularMarketDayHigh
    const low        = meta.regularMarketDayLow
    const volume     = meta.regularMarketVolume

    const result = {
      price, change, changePercent: changePct,
      up:     change >= 0,
      val:    fmt(price),
      chg:    (change >= 0 ? '+' : '') + fmt(change),
      pct:    (changePct >= 0 ? '+' : '') + fmt(changePct) + '%',
      max:    fmt(high),
      min:    fmt(low),
      vol:    fmtVol(volume),
    }
    setCache(key, result)
    return result
  } catch (err) {
    console.warn(`[marketApi] fetchQuote(${symbol}):`, err.message)
    return null
  }
}

/**
 * Obtiene datos históricos para el gráfico
 * @param {string} symbol
 * @param {'1d'|'5d'|'1mo'|'3mo'|'1y'} range
 * @returns {Array<{time, value}> | null}
 */
export async function fetchChart(symbol, range = '1d') {
  const interval = range === '1d' ? '5m' : range === '5d' ? '30m' : range === '1mo' ? '1d' : range === '3mo' ? '1d' : '1wk'
  const key = `chart_${symbol}_${range}`
  const cached = getCached(key)
  if (cached) return cached

  try {
    const yahooUrl = encodeURIComponent(`${PROXY}${encodeURIComponent(symbol)}?interval=${interval}&range=${range}`)
    const res = await fetch(`${CORS}${yahooUrl}`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const wrapper = await res.json()
    const json = JSON.parse(wrapper.contents)

    const result = json?.chart?.result?.[0]
    if (!result) return null

    const timestamps = result.timestamp || []
    const closes     = result.indicators?.quote?.[0]?.close || []

    const data = timestamps
      .map((ts, i) => {
        const d = new Date(ts * 1000)
        const time = range === '1d'
          ? d.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })
          : d.toLocaleDateString('es-CO', { month: 'short', day: 'numeric' })
        return { time, value: closes[i] != null ? parseFloat(closes[i].toFixed(2)) : null }
      })
      .filter(d => d.value !== null)

    if (data.length === 0) return null
    setCache(key, data)
    return data
  } catch (err) {
    console.warn(`[marketApi] fetchChart(${symbol}, ${range}):`, err.message)
    return null
  }
}

/**
 * Busca símbolos por nombre o ticker
 * @returns {Array<{symbol, name, exchange, type}>}
 */
export async function searchSymbols(query) {
  if (!query || query.length < 2) return []
  const key = `search_${query.toLowerCase()}`
  const cached = getCached(key)
  if (cached) return cached

  try {
    const yahooUrl = encodeURIComponent(`https://query2.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(query)}&quotesCount=8&newsCount=0`)
    const res = await fetch(`${CORS}${yahooUrl}`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const wrapper = await res.json()
    const json = JSON.parse(wrapper.contents)

    const results = (json?.quotes || []).map(q => ({
      symbol:   q.symbol,
      name:     q.longname || q.shortname || q.symbol,
      exchange: q.exchDisp || q.exchange || '',
      type:     q.typeDisp || q.quoteType || '',
    }))
    setCache(key, results)
    return results
  } catch (err) {
    console.warn(`[marketApi] searchSymbols(${query}):`, err.message)
    return []
  }
}

export function clearCache() { cache.clear() }
