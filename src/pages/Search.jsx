import { useState, useEffect, useRef } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { INDICES } from '../data'
import { searchSymbols, fetchQuote } from '../services/marketApi'
import styles from './Search.module.css'

const ALL_STATIC = [...INDICES.us, ...INDICES.eu, ...INDICES.as]

export default function Search() {
  const [q, setQ]             = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [isLive, setIsLive]   = useState(false)
  const debounceRef = useRef(null)

  useEffect(() => {
    if (!q) { setResults([]); setIsLive(false); return }

    // Resultado estático inmediato
    const staticHits = ALL_STATIC.filter(
      m => m.name.toLowerCase().includes(q.toLowerCase()) || m.sym.toLowerCase().includes(q.toLowerCase())
    )
    setResults(staticHits.map(m => ({ ...m, source: 'static' })))
    setIsLive(false)

    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(async () => {
      setLoading(true)
      try {
        const apiResults = await searchSymbols(q)
        if (apiResults.length > 0) {
          const enriched = await Promise.all(
            apiResults.slice(0, 8).map(async (r) => {
              const quote = await fetchQuote(r.symbol)
              return {
                sym:      r.symbol,
                name:     r.name,
                val:      quote?.val    || '—',
                chg:      quote?.chg    || '—',
                pct:      quote?.pct    || '—',
                up:       quote?.up     ?? true,
                exchange: r.exchange,
                type:     r.type,
                source:   'live',
              }
            })
          )
          setResults(enriched)
          setIsLive(true)
        }
      } catch (err) {
        console.error('[Search]', err)
      } finally {
        setLoading(false)
      }
    }, 500)

    return () => clearTimeout(debounceRef.current)
  }, [q])

  return (
    <div>
      <Navbar />
      <div className={styles.wrap}>
        <h1 className={styles.title}>Buscar Mercados</h1>
        <p className={styles.sub}>Encuentra información sobre índices, acciones y activos financieros</p>

        <div className={styles.searchBox}>
          <span>🔍</span>
          <input
            autoFocus
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Buscar por nombre o símbolo (ej: AAPL, Tesla, ^DJI, Bitcoin)..."
          />
          {loading && <span style={{ color:'#94a3b8', fontSize:13 }}>⏳</span>}
        </div>

        {q && results.length > 0 && (
          <div style={{ textAlign:'center', fontSize:12, color: isLive ? '#22c55e' : '#f59e0b', marginBottom:8 }}>
            {isLive ? '● Resultados en tiempo real · Yahoo Finance' : '⚠ Resultados locales — buscando en Yahoo Finance...'}
          </div>
        )}

        <div className={styles.results}>
          {!q && (
            <div className={styles.empty}>
              <div className={styles.emptyIcon}>🔍</div>
              <p>Busca cualquier índice, acción o activo...</p>
            </div>
          )}
          {q && !loading && results.length === 0 && (
            <div className={styles.empty}><p>No se encontraron resultados para "{q}"</p></div>
          )}
          {results.map(m => (
            <div key={m.sym} className={styles.result}>
              <div>
                <div className={styles.rSym}>{m.sym}</div>
                <div className={styles.rName}>
                  {m.name}
                  {m.exchange && <span style={{ color:'#64748b', fontSize:11, marginLeft:6 }}>· {m.exchange}</span>}
                  {m.type     && <span style={{ color:'#64748b', fontSize:11, marginLeft:4 }}>· {m.type}</span>}
                </div>
              </div>
              <div className={styles.rRight}>
                <div className={styles.rVal}>{m.val}</div>
                {m.chg !== '—' && (
                  <div className={`${styles.rChg} ${m.up ? styles.up : styles.down}`}>{m.chg} ({m.pct})</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  )
}
