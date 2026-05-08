import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import styles from './Auth.module.css'

export default function Register() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    login(email || 'juangomez@email.com', name || 'Juan Gomez')
    navigate('/dashboard')
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.logoWrap}>
          <div className={styles.logoBig}>📈</div>
          <div className={styles.appName}>global finance</div>
        </div>
        <h2 className={styles.title}>Crear cuenta</h2>
        <p className={styles.sub}>Únete a nuestra plataforma de mercados financieros</p>

        <form onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label>Nombre completo</label>
            <div className={styles.inputWrap}>
              <span>👤</span>
              <input type="text" placeholder="Juan gomez" value={name} onChange={e => setName(e.target.value)} />
            </div>
          </div>
          <div className={styles.field}>
            <label>Correo electrónico</label>
            <div className={styles.inputWrap}>
              <span>✉️</span>
              <input type="email" placeholder="tu@email.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
          </div>
          <div className={styles.field}>
            <label>Contraseña</label>
            <div className={styles.inputWrap}>
              <span>🔒</span>
              <input type="password" placeholder="••••••••" />
            </div>
          </div>
          <div className={styles.field}>
            <label>Confirmar contraseña</label>
            <div className={styles.inputWrap}>
              <span>🔒</span>
              <input type="password" placeholder="••••••••" />
            </div>
          </div>

          <label className={styles.checkRow}>
            <input type="checkbox" /> Acepto los términos y condiciones y la política de privacidad
          </label>

          <button type="submit" className={styles.btnFull}>Crear cuenta</button>
        </form>

        <p className={styles.bottom}>¿Ya tienes cuenta? <Link to="/login" className={styles.link}>Iniciar sesión</Link></p>
      </div>
    </div>
  )
}
