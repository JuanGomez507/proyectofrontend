import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import DashLayout from './DashLayout'
import { fetchQuote, fetchChart } from '../../services/marketApi'
import styles from './DashPages.module.css'

const TRACKED = [
  { name:'Dow Jones', sym:'^DJI',   region:'América', color:'#3b82f6' },
  { name:'S&P 500',   sym:'^GSPC',  region:'América', color:'#6366f1' },
  { name:'DAX',       sym:'^GDAXI', region:'Europa',  color:'#a855f7' },
  { name:'Nikkei',    sym:'^N225',  region:'Asia',    color:'#22c55e' },
  { name:'Hang Seng', sym:'^HSI',   region:'Asia',    color:'#ef4444' },
  { name:'FTSE 100',  sym:'^FTSE',  region:'Europa',  color:'#f59e0b' },
]

const PIE_DATA = [
  { name:'América', value:60, color:'#3b82f6' },
  { name:'Asia',    value:25, color:'#22c55e' },
  { name:'Europa',  value:15, color:'#a855f7' },
]

export default function Reportes() {
  const [barData, setBarData]       = useState([])
  const [quotes, setQuotes]         = useState([])
  const [spxChart, setSpxChart]     = useState([])
  const [loading, setLoading]       = useState(true)
  const [isLive, setIsLive]         = useState(false)

  const exportCSV = () => {
    const rows = [
      ['Índice', 'Símbolo', 'Región', 'Precio', 'Cambio', '% Cambio', 'Estado'],
      ...(quotes.length > 0 ? quotes : TRACKED).map(q => [
        q.name, q.sym, q.region, q.val || '—', q.chg || '—', q.pct || '—', q.up ? 'Alcista' : 'Bajista',
      ]),
    ]
    const csv  = rows.map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href     = url
    a.download = `reporte_global_finance_${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  async function load() {
    setLoading(true)
    const liveQuotes = await Promise.all(TRACKED.map(t => fetchQuote(t.sym)))
    const hasLive    = liveQuotes.some(q => q !== null)
    setIsLive(hasLive)

    const bar = TRACKED.map((t, i) => {
      const q = liveQuotes[i]
      return {
        name:  t.name,
        value: q ? parseFloat(q.changePercent?.toFixed(2) ?? 0) : 0,
        color: t.color,
      }
    })
    setBarData(bar)

    const quoteRows = TRACKED.map((t, i) => {
      const q = liveQuotes[i]
      return { ...t, val: q?.val || '—', chg: q?.chg || '—', pct: q?.pct || '—', up: q?.up ?? true }
    })
    setQuotes(quoteRows)

    const chart = await fetchChart('^GSPC', '1mo')
    if (chart && chart.length > 0) setSpxChart(chart)
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const changes = barData.map(b => b.value).filter(v => v !== 0)
  const avg  = changes.length ? changes.reduce((a,b) => a+b, 0) / changes.length : 0
  const max  = changes.length ? Math.max(...changes) : 0
  const min  = changes.length ? Math.min(...changes) : 0
  const maxName = barData.find(b => b.value === max)?.name || '—'
  const minName = barData.find(b => b.value === min)?.name || '—'

  return (
    <DashLayout>
      <div className={styles.pageTopRow}>
        <div>
          <div className={styles.pageTitle}>Reportes</div>
          <div className={styles.pageSub}>
            Análisis y visualización de datos de mercados
            {isLive
              ? <span style={{ color:'#22c55e', marginLeft:8, fontSize:12 }}>● Datos en vivo · Yahoo Finance</span>
              : loading
                ? <span style={{ color:'#94a3b8', marginLeft:8, fontSize:12 }}>⏳ Cargando...</span>
                : <span style={{ color:'#f59e0b', marginLeft:8, fontSize:12 }}>⚠ Sin conexión</span>
            }
          </div>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <button className={styles.btnBlue} onClick={load} disabled={loading} style={{ opacity:loading ? 0.6:1 }}>
            {loading ? '⏳' : '↻'} Actualizar
          </button>
          <button className={styles.btnBlue} onClick={exportCSV}>⬇ Exportar reporte</button>
        </div>
      </div>

      {/* Stats */}
      <div className={styles.repStats}>
        {[
          { icon:'📊', label:'Mercados monitoreados', val: TRACKED.length, sub:'Activos' },
          { icon:'↗',  label:'Promedio del día',   val: (avg >= 0 ? '+' : '') + avg.toFixed(2) + '%', sub:'Hoy', color: avg >= 0 ? 'var(--green)' : 'var(--red)' },
          { icon:'↗',  label:'Mayor ganancia',      val: '+' + max.toFixed(2) + '%', sub:maxName, color:'var(--green)' },
          { icon:'↘',  label:'Mayor pérdida',       val: min.toFixed(2) + '%', sub:minName, color:'var(--red)' },
        ].map(s => (
          <div key={s.label} className={styles.repCard}>
            <div className={styles.repLabel}>{s.icon} {s.label}</div>
            <div className={styles.repVal} style={s.color ? { color:s.color } : {}}>{s.val}</div>
            <div className={styles.repSub}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className={styles.chartsRow}>
        <div className={styles.chartWhite}>
          <h4>Rendimiento hoy por Mercado</h4>
          {loading
            ? <div style={{ height:180, display:'flex', alignItems:'center', justifyContent:'center', color:'#94a3b8' }}>⏳ Cargando...</div>
            : (
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={barData}>
                  <XAxis dataKey="name" tick={{ fontSize:11, fill:'#666' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize:11, fill:'#666' }} axisLine={false} tickLine={false} />
                  <Tooltip formatter={(v) => [(v >= 0 ? '+' : '') + v + '%', 'Cambio']} contentStyle={{ borderRadius:8, fontSize:13 }} />
                  <Bar dataKey="value" radius={[4,4,0,0]}>
                    {barData.map((entry, i) => <Cell key={i} fill={entry.value >= 0 ? '#3b82f6' : '#ef4444'} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )
          }
        </div>

        <div className={styles.chartWhite}>
          <h4>Distribución por Región</h4>
          <div className={styles.pieWrap}>
            <PieChart width={160} height={160}>
              <Pie data={PIE_DATA} cx={75} cy={75} innerRadius={40} outerRadius={72} dataKey="value">
                {PIE_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
            </PieChart>
            <div className={styles.legend}>
              {PIE_DATA.map(d => (
                <div key={d.name} className={styles.legendItem}>
                  <div className={styles.legendDot} style={{ background:d.color }} />
                  {d.name} ({d.value}%)
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* S&P 500 mensual */}
      {spxChart.length > 0 && (
        <div className={styles.chartWhite} style={{ marginTop:24 }}>
          <h4>S&P 500 — Último mes</h4>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={spxChart}>
              <XAxis dataKey="time" tick={{ fontSize:11, fill:'#666' }} axisLine={false} tickLine={false} />
              <YAxis domain={['auto','auto']} tick={{ fontSize:11, fill:'#666' }} axisLine={false} tickLine={false} width={60} />
              <Tooltip formatter={(v) => [v.toLocaleString('en-US'), 'S&P 500']} contentStyle={{ borderRadius:8, fontSize:13 }} />
              <Line type="monotone" dataKey="value" stroke="#a855f7" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Tabla de cotizaciones */}
      <div className={styles.whiteCard} style={{ padding:0, overflow:'hidden', marginTop:24 }}>
        <div style={{ padding:'16px 20px', borderBottom:'1px solid #f1f5f9', fontWeight:600, color:'#1e293b' }}>
          Cotizaciones en tiempo real
        </div>
        <table className={styles.table}>
          <thead>
            <tr><th>Índice</th><th>Región</th><th>Precio</th><th>Cambio</th><th>% Cambio</th><th>Estado</th></tr>
          </thead>
          <tbody>
            {(quotes.length > 0 ? quotes : TRACKED).map(q => (
              <tr key={q.sym} style={{ opacity:loading ? 0.5 : 1, transition:'opacity 0.3s' }}>
                <td>
                  <span className={styles.indexName}>{q.name}</span>
                  <span className={styles.symLabel}>{q.sym}</span>
                </td>
                <td style={{ color:'#64748b', fontSize:13 }}>{q.region}</td>
                <td className={styles.mono}>{q.val || '—'}</td>
                <td style={{ color: q.up ? 'var(--green)' : 'var(--red)' }}>{q.chg || '—'}</td>
                <td style={{ color: q.up ? 'var(--green)' : 'var(--red)' }}>{q.pct || '—'}</td>
                <td>
                  {q.up
                    ? <span className={styles.badgeUp}>↗ Alcista</span>
                    : <span className={styles.badgeDown}>↘ Bajista</span>
                  }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashLayout>
  )
}
