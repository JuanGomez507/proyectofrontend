import { useState, useEffect } from 'react'
import { useAuth } from '../../AuthContext'
import DashLayout from './DashLayout'
import { fetchQuote } from '../../services/marketApi'
import styles from './DashPages.module.css'

const DEFAULT_WL = [
  { name:'Dow Jones',  sym:'^DJI',   val:'39,127.14', chg:'+125.32', pct:'+0.32%', up:true  },
  { name:'S&P 500',    sym:'^GSPC',  val:'5,088.80',  chg:'+18.45',  pct:'+0.36%', up:true  },
  { name:'Nikkei 225', sym:'^N225',  val:'38,456.78', chg:'+234.56', pct:'+0.61%', up:true  },
  { name:'DAX',        sym:'^GDAXI', val:'17,689.71', chg:'+89.45',  pct:'+0.51%', up:true  },
  { name:'FTSE 100',   sym:'^FTSE',  val:'7,745.83',  chg:'-24.31',  pct:'-0.31%', up:false },
  { name:'Hang Seng',  sym:'^HSI',   val:'16,385.87', chg:'-121.54', pct:'-0.73%', up:false },
]

export default function Watchlist() {
  const { user } = useAuth()
  const WL_KEY = `gf_watchlist_${user?.email || 'guest'}`

  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(WL_KEY)) || DEFAULT_WL } catch { return DEFAULT_WL }
  })
  const [loading, setLoading]       = useState(true)
  const [isLive, setIsLive]         = useState(false)
  const [lastUpdate, setLastUpdate] = useState(null)
  const [showModal, setShowModal]   = useState(false)
  const [newName, setNewName]       = useState('')
  const [newSym, setNewSym]         = useState('')
  const [addError, setAddError]     = useState('')

  async function load(list) {
    setLoading(true)
    const updated = await Promise.all(
      list.map(async (w) => {
        const live = await fetchQuote(w.sym)
        if (!live) return w
        return { ...w, val:live.val, chg:live.chg, pct:live.pct, up:live.up }
      })
    )
    setIsLive(updated.some((w, i) => w.val !== list[i].val))
    setItems(updated)
    localStorage.setItem(WL_KEY, JSON.stringify(updated))
    setLastUpdate(new Date().toLocaleTimeString('es-CO'))
    setLoading(false)
  }

  useEffect(() => {
    const saved = (() => { try { return JSON.parse(localStorage.getItem(WL_KEY)) || DEFAULT_WL } catch { return DEFAULT_WL } })()
    load(saved)
  }, [])

  const remove = (sym) => {
    const next = items.filter(w => w.sym !== sym)
    setItems(next)
    localStorage.setItem(WL_KEY, JSON.stringify(next))
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    setAddError('')
    const sym  = newSym.trim().toUpperCase()
    const name = newName.trim()
    if (!sym || !name) { setAddError('Completa todos los campos.'); return }
    if (items.find(w => w.sym === sym)) { setAddError('Este símbolo ya está en tu watchlist.'); return }
    const entry = { name, sym, val:'—', chg:'—', pct:'—', up:true }
    const next  = [...items, entry]
    setItems(next)
    localStorage.setItem(WL_KEY, JSON.stringify(next))
    setShowModal(false)
    setNewName('')
    setNewSym('')
    const live = await fetchQuote(sym)
    if (live) {
      setItems(prev => {
        const updated = prev.map(w => w.sym === sym ? { ...w, val:live.val, chg:live.chg, pct:live.pct, up:live.up } : w)
        localStorage.setItem(WL_KEY, JSON.stringify(updated))
        return updated
      })
    }
  }

  const openModal = () => { setShowModal(true); setAddError(''); setNewName(''); setNewSym('') }

  const rising  = items.filter(w => w.up).length
  const falling = items.length - rising

  return (
    <DashLayout>
      <div className={styles.pageTopRow}>
        <div>
          <div className={styles.pageTitle}>Watchlist</div>
          <div className={styles.pageSub}>
            Lista personalizada de índices favoritos
            {isLive
              ? <span style={{ color:'#22c55e', marginLeft:8, fontSize:12 }}>● En vivo{lastUpdate ? ` · ${lastUpdate}` : ''}</span>
              : loading
                ? <span style={{ color:'#94a3b8', marginLeft:8, fontSize:12 }}>⏳ Cargando...</span>
                : <span style={{ color:'#f59e0b', marginLeft:8, fontSize:12 }}>⚠ Sin conexión</span>
            }
          </div>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <button className={styles.btnBlue} onClick={() => load(items)} disabled={loading}
            style={{ opacity:loading ? 0.6 : 1 }}>
            {loading ? '⏳' : '↻'} Actualizar
          </button>
          <button className={styles.btnBlue} onClick={openModal}>+ Agregar índice</button>
        </div>
      </div>

      <div className={styles.statCards}>
        <div className={styles.statCard}><div className={styles.scLabel}>Total watchlist</div><div className={styles.scVal}>{items.length}</div></div>
        <div className={styles.statCard}><div className={styles.scLabel}>En alza</div><div className={styles.scVal} style={{ color:'var(--green)' }}>{rising}</div></div>
        <div className={styles.statCard}><div className={styles.scLabel}>En baja</div><div className={styles.scVal} style={{ color:'var(--red)' }}>{falling}</div></div>
      </div>

      <div className={styles.whiteCard} style={{ padding:0, overflow:'hidden' }}>
        <table className={styles.table}>
          <thead>
            <tr><th>Índice</th><th>Precio</th><th>Cambio</th><th>% Cambio</th><th>Estado</th><th>Acción</th></tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr><td colSpan={6} style={{ textAlign:'center', color:'#aaa', padding:'2rem' }}>
                No hay índices en tu watchlist. Agrega uno con el botón de arriba.
              </td></tr>
            )}
            {items.map(w => (
              <tr key={w.sym} style={{ opacity:loading ? 0.5 : 1, transition:'opacity 0.3s' }}>
                <td>
                  <span className={styles.starFilled}>★</span>
                  <span className={styles.indexName}>{w.name}</span>
                  <span className={styles.symLabel}>{w.sym}</span>
                </td>
                <td className={styles.mono}>{w.val}</td>
                <td style={{ color: w.up ? 'var(--green)' : 'var(--red)' }}>{w.chg}</td>
                <td style={{ color: w.up ? 'var(--green)' : 'var(--red)' }}>{w.pct}</td>
                <td>
                  {w.up
                    ? <span className={styles.badgeUp}>↗ Alcista</span>
                    : <span className={styles.badgeDown}>↘ Bajista</span>
                  }
                </td>
                <td><button className={styles.removeBtn} onClick={() => remove(w.sym)} title="Eliminar">✕</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalTitle}>Agregar índice a Watchlist</div>
            <form onSubmit={handleAdd}>
              <div className={styles.modalField}>
                <label>Nombre del índice</label>
                <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="Ej: S&P 500" autoFocus />
              </div>
              <div className={styles.modalField}>
                <label>Símbolo</label>
                <input value={newSym} onChange={e => setNewSym(e.target.value)} placeholder="Ej: ^GSPC" />
              </div>
              {addError && <p style={{ color:'#e53e3e', fontSize:13, marginBottom:8 }}>{addError}</p>}
              <div className={styles.modalActions}>
                <button type="button" className={styles.btnGhost} onClick={() => setShowModal(false)}>Cancelar</button>
                <button type="submit" className={styles.btnBlue}>Agregar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashLayout>
  )
}
