import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import styles from './Auth.module.css'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const result = login(email, password)
    if (result.ok) {
      navigate('/dashboard')
    } else {
      setError(result.error)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.logoWrap}>
          <div className={styles.logoBig}>📈</div>
          <div className={styles.appName}>global finance</div>
        </div>
        <h2 className={styles.title}>Iniciar sesión</h2>
        <p className={styles.sub}>Accede a tu cuenta de global finance</p>

        <form onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label>Correo electrónico</label>
            <div className={styles.inputWrap}>
              <span>✉️</span>
              <input type="email" placeholder="tu@email.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
          </div>

          <div className={styles.fieldRow}>
            <label>Contraseña</label>
            <span className={styles.forgot}>¿Olvidaste tu contraseña?</span>
          </div>
          <div className={styles.inputWrap} style={{ marginBottom: '0.75rem' }}>
            <span>🔒</span>
            <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>

          {error && <p style={{ color: '#e53e3e', fontSize: '0.85rem', marginBottom: '0.5rem' }}>{error}</p>}

          <label className={styles.checkRow}>
            <input type="checkbox" /> Recordar mi sesión
          </label>

          <button type="submit" className={styles.btnFull}>Iniciar sesión</button>
        </form>

        <p className={styles.bottom}>¿No tienes cuenta? <Link to="/registro" className={styles.link}>Registrarse</Link></p>
      </div>
    </div>
  )
}
