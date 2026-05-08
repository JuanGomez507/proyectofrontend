import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { INDICES, NEWS } from '../data'
import { fetchQuote, fetchChart } from '../services/marketApi'
import styles from './Home.module.css'

const HIGHLIGHT_SYMS = [
  { sym: '^DJI',  name: 'Dow Jones'  },
  { sym: '^IXIC', name: 'NASDAQ'     },
  { sym: '^GSPC', name: 'S&P 500'    },
  { sym: '^GDAXI',name: 'DAX'        },
  { sym: '^N225', name: 'Nikkei 225' },
]

const STATIC_HIGHLIGHTS = [INDICES.us[0], INDICES.us[1], INDICES.us[2], INDICES.eu[0], INDICES.as[0]]

const SUMMARY_GROUPS = [
  { region: '🇺🇸 Estados Unidos', syms: ['^DJI', '^IXIC'] },
  { region: '🇪🇺 Europa',          syms: ['^GDAXI', '^FTSE'] },
  { region: '🌏 Asia',             syms: ['^N225', '^HSI'] },
]
const SYM_NAMES = { '^DJI':'Dow Jones', '^IXIC':'NASDAQ', '^GDAXI':'DAX', '^FTSE':'FTSE 100', '^N225':'Nikkei 225', '^HSI':'Hang Seng' }
const STATIC_SUMMARY = {
  '^DJI':  { pct:'+0.32%', up:true  }, '^IXIC': { pct:'-0.28%', up:false },
  '^GDAXI':{ pct:'+0.51%', up:true  }, '^FTSE': { pct:'-0.31%', up:false },
  '^N225': { pct:'+0.61%', up:true  }, '^HSI':  { pct:'-0.73%', up:false },
}

export default function Home() {
  const navigate = useNavigate()
  const [highlights, setHighlights] = useState(STATIC_HIGHLIGHTS)
  const [summary, setSummary]       = useState(STATIC_SUMMARY)
  const [chartData, setChartData]   = useState([])
  const [spxQuote, setSpxQuote]     = useState(INDICES.us[2])
  const [isLive, setIsLive]         = useState(false)
  const [period, setPeriod]         = useState('1d')

  useEffect(() => {
    // Cargar highlights
    Promise.all(HIGHLIGHT_SYMS.map(s => fetchQuote(s.sym))).then(quotes => {
      const updated = STATIC_HIGHLIGHTS.map((h, i) => {
        const q = quotes[i]
        if (!q) return h
        return { ...h, val: q.val, chg: q.chg, pct: q.pct, up: q.up }
      })
      if (quotes.some(q => q !== null)) setIsLive(true)
      setHighlights(updated)
    })

    // Cargar summary
    const allSummarySyms = SUMMARY_GROUPS.flatMap(g => g.syms)
    Promise.all(allSummarySyms.map(s => fetchQuote(s))).then(quotes => {
      const map = {}
      allSummarySyms.forEach((s, i) => {
        if (quotes[i]) map[s] = { pct: quotes[i].pct, up: quotes[i].up }
        else map[s] = STATIC_SUMMARY[s]
      })
      setSummary(map)
    })

    // Cargar S&P 500 quote + chart
    fetchQuote('^GSPC').then(q => { if (q) setSpxQuote({ ...INDICES.us[2], ...q }) })
    fetchChart('^GSPC', '1d').then(d => { if (d && d.length > 0) setChartData(d) })
  }, [])

  useEffect(() => {
    fetchChart('^GSPC', period).then(d => { if (d && d.length > 0) setChartData(d) })
  }, [period])

  return (
    <div>
      <Navbar />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Seguimiento de Mercados<br />Financieros Globales</h1>
          <p>Accede a información en tiempo real de las principales bolsas de valores del mundo. Mantente informado y toma decisiones inteligentes.</p>
          <div className={styles.heroBtns}>
            <button className={styles.btnWhite} onClick={() => navigate('/registro')}>Comenzar Gratis</button>
            <button className={styles.btnOutline} onClick={() => navigate('/mercados')}>Explorar Mercados →</button>
          </div>
        </div>
      </section>

      {/* SEARCH BAR */}
      <div className={styles.searchWrap}>
        <div className={styles.searchBar} onClick={() => navigate('/buscar')}>
          <span className={styles.searchIcon}>🔍</span>
          <span className={styles.searchPlaceholder}>Buscar mercados, índices o activos financieros...</span>
          <span className={styles.kbd}>Ctrl + K</span>
        </div>
      </div>

      {/* FEATURE CARDS */}
      <section className={styles.features}>
        <div className={styles.featCard}>
          <div className={styles.featIcon} style={{ background:'linear-gradient(135deg,#7c3aed,#a855f7)' }}>🌐</div>
          <h3>Mercados Globales</h3>
          <p>Acceso a bolsas de América, Europa y Asia</p>
        </div>
        <div className={styles.featCard}>
          <div className={styles.featIcon} style={{ background:'linear-gradient(135deg,#059669,#10b981)' }}>📊</div>
          <h3>Datos en Tiempo Real</h3>
          <p>Información actualizada de índices y precios</p>
        </div>
        <div className={styles.featCard}>
          <div className={styles.featIcon} style={{ background:'linear-gradient(135deg,#db2777,#e879f9)' }}>🕐</div>
          <h3>Seguimiento Personalizado</h3>
          <p>Crea listas de mercados favoritos</p>
        </div>
      </section>

      {/* INDICES DESTACADOS */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Índices Destacados {isLive && <span style={{ color:'#22c55e', fontSize:13, fontWeight:400 }}>● vivo</span>}</h2>
          <span className={styles.seeAll} onClick={() => navigate('/mercados')}>Ver todos →</span>
        </div>
        <div className={styles.indicesRow}>
          {highlights.map(idx => (
            <div key={idx.sym} className={styles.idxCard}>
              <div className={styles.idxName}>{idx.name}</div>
              <div className={styles.idxVal}>{idx.val}</div>
              <div className={`${styles.idxChg} ${idx.up ? styles.up : styles.down}`}>
                {idx.up ? '↗' : '↘'} {idx.chg} ({idx.pct})
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CHART + SUMMARY */}
      <div className={styles.chartGrid}>
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <div>
              <div className={styles.chartTitle}>S&P 500</div>
              <div className={styles.chartVal}>{spxQuote.val}</div>
              <div className={`${styles.chartChg} ${spxQuote.up ? styles.up : styles.down}`}>
                {spxQuote.up ? '↗' : '↘'} {spxQuote.chg} ({spxQuote.pct})
              </div>
            </div>
            <div className={styles.timeBtns}>
              {[['1d','1D'],['5d','1S'],['1mo','1M'],['1y','1A']].map(([val, label]) => (
                <button key={val} className={`${styles.tbtn} ${period === val ? styles.tbtnActive : ''}`}
                  onClick={() => setPeriod(val)}>{label}</button>
              ))}
            </div>
          </div>
          {chartData.length > 0
            ? (
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={chartData}>
                  <XAxis dataKey="time" tick={{ fill:'#94a3b8', fontSize:11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={['auto','auto']} tick={{ fill:'#94a3b8', fontSize:11 }} axisLine={false} tickLine={false} width={60} />
                  <Tooltip contentStyle={{ background:'#1a1a3a', border:'1px solid #2a2a4a', borderRadius:8, color:'#e2e8f0', fontSize:13 }} />
                  <Line type="monotone" dataKey="value" stroke="#a855f7" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            )
            : <div style={{ height:200, display:'flex', alignItems:'center', justifyContent:'center', color:'#94a3b8' }}>⏳ Cargando gráfico...</div>
          }
        </div>

        <div className={styles.summaryCard}>
          <div className={styles.summaryTitle}>Resumen de Mercados</div>
          {SUMMARY_GROUPS.map(g => (
            <div key={g.region}>
              <div className={styles.regionLabel}>{g.region}</div>
              {g.syms.map(sym => {
                const d = summary[sym] || STATIC_SUMMARY[sym]
                return (
                  <div key={sym} className={styles.mktRow}>
                    <span>{SYM_NAMES[sym]}</span>
                    <span className={d.up ? styles.up : styles.down}>{d.pct}</span>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {/* NEWS */}
      <section className={styles.section}>
        <h2 className={styles.newsTitle}>Noticias y Variaciones Principales</h2>
        <div className={styles.newsGrid}>
          {NEWS.map((n, i) => (
            <div key={i} className={styles.newsCard}>
              <h4>{n.title}</h4>
              <p>{n.body}</p>
              <span className={styles.newsTime}>{n.time}</span>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
