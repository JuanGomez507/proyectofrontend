import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../AuthContext'
import styles from './DashLayout.module.css'

const LINKS = [
  { to: '/dashboard/perfil',    icon: '👤', label: 'Perfil' },
  { to: '/dashboard/watchlist', icon: '⭐', label: 'Watchlist' },
  { to: '/dashboard/guardados', icon: '🔖', label: 'Mercados Guardados' },
  { to: '/dashboard/reportes',  icon: '📋', label: 'Reportes' },
]

export default function DashLayout({ children }) {
  const { pathname } = useLocation()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <div>
      {/* Top bar */}
      <div className={styles.topbar}>
        <Link to="/" className={styles.logo}>
          <div className={styles.logoIcon}>📈</div>
          <span>global finance</span>
        </Link>
        <Link to="/" className={styles.backBtn}>← Volver al inicio</Link>
        <div className={styles.userBadge}>
          <div className={styles.avatar}>{user?.initials || 'Juan Gomez'}</div>
          <div className={styles.userInfo}>
            <div className={styles.uname}>{user?.name || 'Juan David Gomez'}</div>
            <div className={styles.uemail}>{user?.email || 'juandg@ejemplo.com'}</div>
          </div>
        </div>
      </div>

      {/* Layout */}
      <div className={styles.layout}>
        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.sideTitle}>🔲 Dashboard</div>
          {LINKS.map(l => (
            <Link key={l.to} to={l.to} className={`${styles.sideLink} ${pathname === l.to ? styles.sideLinkActive : ''}`}>
              {l.icon} {l.label}
            </Link>
          ))}
          <button className={styles.logoutBtn} onClick={handleLogout}>→ Cerrar sesión</button>
        </aside>

        {/* Content */}
        <main className={styles.content}>
          {children}
        </main>
      </div>
    </div>
  )
}
