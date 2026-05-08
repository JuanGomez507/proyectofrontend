import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { pathname } = useLocation()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>
        <div className={styles.logoIcon}>📈</div>
        <span>global finance</span>
      </Link>

      <div className={styles.links}>
        <Link to="/"        className={`${styles.link} ${pathname === '/'         ? styles.active : ''}`}>Inicio</Link>
        <Link to="/nosotros" className={`${styles.link} ${pathname === '/nosotros' ? styles.active : ''}`}>Nosotros</Link>
        <Link to="/mercados" className={`${styles.link} ${pathname.startsWith('/mercados') ? styles.active : ''}`}>Mercados</Link>
        <Link to="/buscar"   className={`${styles.link} ${pathname === '/buscar'   ? styles.active : ''}`}>🔍</Link>
      </div>

      <div className={styles.actions}>
        {user ? (
          <>
            <Link to="/dashboard" className={styles.userBadge}>
              <div className={styles.avatar}>{user.initials}</div>
              <span>{user.name}</span>
            </Link>
            <button className={styles.btnLogout} onClick={handleLogout}>Salir</button>
          </>
        ) : (
          <>
            <Link to="/login"    className={styles.btnLogin}>→ Login</Link>
            <Link to="/registro" className={styles.btnRegister}>👤 Registro</Link>
          </>
        )}
      </div>
    </nav>
  )
}
