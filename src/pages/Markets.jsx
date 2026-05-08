import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useIndices, useChartData } from '../hooks/useMarketData'
import styles from './Markets.module.css'

const TABS    = { us: '🇺🇸 Estados Unidos', eu: '🇪🇺 Europa', as: '🌏 Asia' }
const PERIODS = ['1d', '5d', '1mo', '3mo', '1y']
const PERIOD_LABELS = { '1d': '1D', '5d': '1S', '1mo': '1M', '3mo': '3M', '1y': '1A' }

export default function Markets() {
  const [tab, setTab]         = useState('us')
  const [range, setRange]     = useState('1d')
  const [selected, setSelected] = useState(0)

  const { indices, loading: loadIdx, isLive: liveIdx, refresh } = useIndices(tab)
  const activeIdx = indices[selected] || indices[0]
  const { chartData, loading: loadChart, isLive: liveChart } = useChartData(activeIdx?.sym, range)

  const isLive = liveIdx || liveChart

  return (
    <div>
      <Navbar />

      <div className={styles.hero}>
        <h1>Mercados Financieros</h1>
        <p>Explora los principales índices bursátiles por región</p>
      </div>

      {/* Status bar */}
      <div style={{ display:'flex', justifyContent:'center', alignItems:'center', gap:10, padding:'8px 0', fontSize:13 }}>
        {loadIdx
          ? <span style={{ color:'#94a3b8' }}>⏳ Cargando datos en tiempo real...</span>
          : isLive
            ? <span style={{ color:'#22c55e' }}>● Datos en tiempo real · Yahoo Finance</span>
            : <span style={{ color:'#f59e0b' }}>⚠ Datos de demostración (sin conexión)</span>
        }
        {!loadIdx && (
          <button onClick={refresh} style={{ background:'none', border:'1px solid #334155', color:'#94a3b8', borderRadius:6, padding:'2px 10px', cursor:'pointer', fontSize:12 }}>
            ↻ Actualizar
          </button>
        )}
      </div>

      {/* Region tabs */}
      <div className={styles.tabs}>
        {Object.entries(TABS).map(([k, v]) => (
          <button key={k} className={`${styles.tab} ${tab === k ? styles.tabActive : ''}`}
            onClick={() => { setTab(k); setSelected(0) }}>{v}</button>
        ))}
      </div>

      {/* Index cards */}
      <div className={styles.cards}>
        {indices.map((m, i) => (
          <div key={m.sym}
            className={styles.card}
            style={{ opacity: loadIdx ? 0.5 : 1, transition:'opacity 0.3s', cursor:'pointer',
                     border: selected === i ? '2px solid #a855f7' : undefined }}
            onClick={() => setSelected(i)}
          >
            <button className={styles.star}>☆</button>
            <div className={styles.ticker}>{m.sym}</div>
            <div className={styles.mktName}>{m.name}</div>
            <div className={styles.mktVal}>{m.val}</div>
            <div className={`${styles.mktChg} ${m.up ? styles.up : styles.down}`}>
              {m.up ? '↗' : '↘'} {m.chg} ({m.pct})
            </div>
            <div className={styles.stats}>
              <div><div className={styles.lbl}>Máximo</div>{m.max}</div>
              <div><div className={styles.lbl}>Mínimo</div>{m.min}</div>
              <div><div className={styles.lbl}>Volumen</div>{m.vol}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className={styles.chartWrap}>
        <div className={styles.chartCard}>
          <div className={styles.chartTop}>
            <div>
              <div className={styles.chartName}>{activeIdx?.name}</div>
              <div className={styles.chartVal}>{activeIdx?.val}</div>
              <div className={`${styles.chartChg} ${activeIdx?.up ? styles.up : styles.down}`}>
                {activeIdx?.up ? '↗' : '↘'} {activeIdx?.chg} ({activeIdx?.pct})
                {liveChart && <span style={{ color:'#22c55e', fontSize:11, marginLeft:8 }}>● vivo</span>}
              </div>
            </div>
            <div className={styles.periods}>
              {PERIODS.map(p => (
                <button key={p} className={`${styles.pbtn} ${range === p ? styles.pbtnActive : ''}`}
                  onClick={() => setRange(p)}>{PERIOD_LABELS[p]}</button>
              ))}
            </div>
          </div>
          {loadChart
            ? <div style={{ height:220, display:'flex', alignItems:'center', justifyContent:'center', color:'#94a3b8' }}>⏳ Cargando gráfico...</div>
            : (
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={chartData}>
                  <XAxis dataKey="time" tick={{ fill:'#94a3b8', fontSize:11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={['auto','auto']} tick={{ fill:'#94a3b8', fontSize:11 }} axisLine={false} tickLine={false} width={60} />
                  <Tooltip contentStyle={{ background:'#1a1a3a', border:'1px solid #2a2a4a', borderRadius:8, color:'#e2e8f0', fontSize:13 }} />
                  <Line type="monotone" dataKey="value" stroke={activeIdx?.up ? '#22c55e' : '#ef4444'} strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            )
          }
        </div>
      </div>

      {/* Description */}
      <div className={styles.descGrid}>
        <div className={styles.descCard}>
          <h3>Sobre {activeIdx?.name}</h3>
          <p>{activeIdx?.desc}</p>
        </div>
        <div className={styles.descCard}>
          <h3>Composición del Mercado</h3>
          {[
            ['Empresas incluidas', activeIdx?.companies],
            ['Hora de apertura',   activeIdx?.open],
            ['Hora de cierre',     activeIdx?.close],
            ['Fundado',            activeIdx?.founded],
          ].map(([lbl, val]) => (
            <div key={lbl} className={styles.descRow}><span>{lbl}</span><strong>{val}</strong></div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}
