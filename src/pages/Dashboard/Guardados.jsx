import { useState } from 'react'
import { useAuth } from '../../AuthContext'
import DashLayout from './DashLayout'
import styles from './DashPages.module.css'

const COLORS = ['#7c3aed', '#10b981', '#a855f7', '#3b82f6', '#f59e0b', '#ef4444']

const DEFAULT_LISTS = [
  { id: 1, color: '#7c3aed', name: 'Mercados Americanos', desc: 'Seguimiento de índices de EE.UU.', items: ['Dow Jones', 'NASDAQ', 'S&P 500'] },
  { id: 2, color: '#10b981', name: 'Mercados Europeos',   desc: 'Principales bolsas europeas',     items: ['DAX', 'FTSE 100', 'CAC 40'] },
  { id: 3, color: '#a855f7', name: 'Mercados Asiáticos',  desc: 'Índices de Asia-Pacífico',         items: ['Nikkei 225', 'Hang Seng'] },
]

export default function Guardados() {
  const { user } = useAuth()
  const LISTS_KEY = `gf_guardados_${user?.email || 'guest'}`

  const [lists, setLists] = useState(() => {
    try { return JSON.parse(localStorage.getItem(LISTS_KEY)) || DEFAULT_LISTS } catch { return DEFAULT_LISTS }
  })
  const [showNewModal, setShowNewModal]   = useState(false)
  const [newName, setNewName]             = useState('')
  const [newDesc, setNewDesc]             = useState('')
  const [newError, setNewError]           = useState('')
  const [openMenu, setOpenMenu]           = useState(null)
  const [addItemModal, setAddItemModal]   = useState(null)
  const [newItem, setNewItem]             = useState('')

  const saveLists = (next) => {
    setLists(next)
    localStorage.setItem(LISTS_KEY, JSON.stringify(next))
  }

  const handleCreateList = (e) => {
    e.preventDefault()
    setNewError('')
    const name = newName.trim()
    if (!name) { setNewError('El nombre es obligatorio.'); return }
    if (lists.find(l => l.name.toLowerCase() === name.toLowerCase())) {
      setNewError('Ya existe una lista con ese nombre.'); return
    }
    const color = COLORS[lists.length % COLORS.length]
    saveLists([...lists, { id: Date.now(), color, name, desc: newDesc.trim(), items: [] }])
    setShowNewModal(false)
    setNewName('')
    setNewDesc('')
  }

  const handleDeleteList = (id) => {
    saveLists(lists.filter(l => l.id !== id))
    setOpenMenu(null)
  }

  const handleAddItem = (e) => {
    e.preventDefault()
    const item = newItem.trim()
    if (!item) return
    saveLists(lists.map(l => l.id === addItemModal ? { ...l, items: [...l.items, item] } : l))
    setNewItem('')
    setAddItemModal(null)
  }

  const handleRemoveItem = (listId, item) => {
    saveLists(lists.map(l => l.id === listId ? { ...l, items: l.items.filter(i => i !== item) } : l))
  }

  const totalItems = lists.reduce((sum, l) => sum + l.items.length, 0)

  const openNewModal = () => { setShowNewModal(true); setNewName(''); setNewDesc(''); setNewError('') }

  return (
    <DashLayout>
      <div className={styles.pageTopRow} onClick={() => setOpenMenu(null)}>
        <div>
          <div className={styles.pageTitle}>Mercados Guardados</div>
          <div className={styles.pageSub}>Organiza tus mercados en listas personalizadas</div>
        </div>
        <button className={styles.btnBlue} onClick={e => { e.stopPropagation(); openNewModal() }}>+ Nueva lista</button>
      </div>

      <div className={styles.statCards}>
        <div className={styles.statCard}><div className={styles.scLabel}>Total de listas</div><div className={styles.scVal}>{lists.length}</div></div>
        <div className={styles.statCard}><div className={styles.scLabel}>Mercados guardados</div><div className={styles.scVal}>{totalItems}</div></div>
        <div className={styles.statCard}><div className={styles.scLabel}>Última actualización</div><div className={styles.scVal} style={{ fontSize:'1rem' }}>Hoy</div></div>
      </div>

      <div className={styles.smGrid} onClick={() => setOpenMenu(null)}>
        {lists.map(l => (
          <div key={l.id} className={styles.smCard}>
            <div className={styles.smHeader}>
              <span style={{ color: l.color }}>📁</span>
              <div>
                <div className={styles.smName}>{l.name}</div>
                <div className={styles.smDesc}>{l.desc}</div>
              </div>
              <div style={{ position:'relative', marginLeft:'auto' }}>
                <button className={styles.moreBtn} onClick={e => { e.stopPropagation(); setOpenMenu(openMenu === l.id ? null : l.id) }}>⋯</button>
                {openMenu === l.id && (
                  <div className={styles.dropMenu} onClick={e => e.stopPropagation()}>
                    <button className={styles.dropItem} onClick={() => { setAddItemModal(l.id); setNewItem(''); setOpenMenu(null) }}>+ Agregar mercado</button>
                    <button className={styles.dropItem} style={{ color:'#ef4444' }} onClick={() => handleDeleteList(l.id)}>Eliminar lista</button>
                  </div>
                )}
              </div>
            </div>

            {l.items.length === 0
              ? <p style={{ fontSize:12, color:'#aaa', margin:'6px 0 10px' }}>Sin mercados aún.</p>
              : l.items.map(it => (
                  <div key={it} className={styles.smItem}>
                    🔖 {it}
                    <button
                      onClick={() => handleRemoveItem(l.id, it)}
                      style={{ marginLeft:'auto', background:'none', border:'none', color:'#ccc', cursor:'pointer', fontSize:12 }}
                      title="Eliminar">✕</button>
                  </div>
                ))
            }

            <div className={styles.smFooter}>
              <span>{l.items.length} mercado{l.items.length !== 1 ? 's' : ''}</span>
              <span className={styles.smLink} onClick={e => { e.stopPropagation(); setAddItemModal(l.id); setNewItem('') }}>+ Agregar →</span>
            </div>
          </div>
        ))}

        <div className={styles.addCard} onClick={openNewModal}>
          <div className={styles.addCircle}>+</div>
          <strong>Crear nueva lista</strong>
          <p>Organiza mercados en categorías personalizadas</p>
        </div>
      </div>

      {showNewModal && (
        <div className={styles.modalOverlay} onClick={() => setShowNewModal(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalTitle}>Crear nueva lista</div>
            <form onSubmit={handleCreateList}>
              <div className={styles.modalField}>
                <label>Nombre de la lista</label>
                <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="Ej: Mercados Latinoamérica" autoFocus />
              </div>
              <div className={styles.modalField}>
                <label>Descripción (opcional)</label>
                <input value={newDesc} onChange={e => setNewDesc(e.target.value)} placeholder="Descripción breve" />
              </div>
              {newError && <p style={{ color:'#e53e3e', fontSize:13, marginBottom:8 }}>{newError}</p>}
              <div className={styles.modalActions}>
                <button type="button" className={styles.btnGhost} onClick={() => setShowNewModal(false)}>Cancelar</button>
                <button type="submit" className={styles.btnBlue}>Crear</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {addItemModal !== null && (
        <div className={styles.modalOverlay} onClick={() => setAddItemModal(null)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <div className={styles.modalTitle}>Agregar mercado a la lista</div>
            <form onSubmit={handleAddItem}>
              <div className={styles.modalField}>
                <label>Nombre del mercado</label>
                <input value={newItem} onChange={e => setNewItem(e.target.value)} placeholder="Ej: NASDAQ" autoFocus />
              </div>
              <div className={styles.modalActions}>
                <button type="button" className={styles.btnGhost} onClick={() => setAddItemModal(null)}>Cancelar</button>
                <button type="submit" className={styles.btnBlue}>Agregar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashLayout>
  )
}
