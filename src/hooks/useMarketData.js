/**
 * useMarketData.js — Hooks para datos de mercado con fallback estático
 */
import { useState, useEffect, useCallback } from 'react'
import { fetchQuote, fetchChart } from '../services/marketApi'
import { INDICES, CHART_DATA } from '../data'

const STATIC = { us: INDICES.us, eu: INDICES.eu, as: INDICES.as }

/** Carga todos los índices de una región con datos reales */
export function useIndices(region) {
  const staticData = STATIC[region] || []
  const [indices, setIndices] = useState(staticData)
  const [loading, setLoading] = useState(true)
  const [isLive, setIsLive]   = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    const updated = await Promise.all(
      staticData.map(async (idx) => {
        const live = await fetchQuote(idx.sym)
        if (!live) return idx
        return { ...idx, val: live.val, chg: live.chg, pct: live.pct,
                         up: live.up, max: live.max, min: live.min, vol: live.vol }
      })
    )
    const gotLive = updated.some((idx, i) => idx.val !== staticData[i].val)
    setIsLive(gotLive)
    setIndices(updated)
    setLoading(false)
  }, [region]) // eslint-disable-line

  useEffect(() => { load() }, [load])
  return { indices, loading, isLive, refresh: load }
}

/** Carga datos históricos para el gráfico */
export function useChartData(symbol, range = '1d') {
  const [chartData, setChartData] = useState(CHART_DATA)
  const [loading, setLoading]     = useState(false)
  const [isLive, setIsLive]       = useState(false)

  useEffect(() => {
    if (!symbol) return
    let cancelled = false
    setLoading(true)
    fetchChart(symbol, range).then(data => {
      if (!cancelled) {
        if (data && data.length > 0) { setChartData(data); setIsLive(true) }
        else { setChartData(CHART_DATA); setIsLive(false) }
        setLoading(false)
      }
    })
    return () => { cancelled = true }
  }, [symbol, range])

  return { chartData, loading, isLive }
}

/** Carga una cotización individual */
export function useQuote(symbol, staticFallback = null) {
  const [quote, setQuote]   = useState(staticFallback)
  const [loading, setLoading] = useState(true)
  const [isLive, setIsLive]   = useState(false)

  useEffect(() => {
    if (!symbol) return
    let cancelled = false
    setLoading(true)
    fetchQuote(symbol).then(data => {
      if (!cancelled) {
        if (data) { setQuote(data); setIsLive(true) }
        setLoading(false)
      }
    })
    return () => { cancelled = true }
  }, [symbol])

  return { quote, loading, isLive }
}
