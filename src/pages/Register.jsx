import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import styles from './Auth.module.css'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [terms, setTerms] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!terms) {
      setError('Debes aceptar los términos y condiciones.')
      return
    }
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.')
      return
    }
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.')
      return
    }
    const result = register(name, email, password)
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
        <h2 className={styles.title}>Crear cuenta</h2>
        <p className={styles.sub}>Únete a nuestra plataforma de mercados financieros</p>

        <form onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label>Nombre completo</label>
            <div className={styles.inputWrap}>
              <span>👤</span>
              <input type="text" placeholder="Juan Gomez" value={name} onChange={e => setName(e.target.value)} required />
            </div>
          </div>
          <div className={styles.field}>
            <label>Correo electrónico</label>
            <div className={styles.inputWrap}>
              <span>✉️</span>
              <input type="email" placeholder="tu@email.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
          </div>
          <div className={styles.field}>
            <label>Contraseña</label>
            <div className={styles.inputWrap}>
              <span>🔒</span>
              <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
          </div>
          <div className={styles.field}>
            <label>Confirmar contraseña</label>
            <div className={styles.inputWrap}>
              <span>🔒</span>
              <input type="password" placeholder="••••••••" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required />
            </div>
          </div>

          {error && <p style={{ color: '#e53e3e', fontSize: '0.85rem', marginBottom: '0.5rem' }}>{error}</p>}

          <label className={styles.checkRow}>
            <input type="checkbox" checked={terms} onChange={e => setTerms(e.target.checked)} />
            Acepto los términos y condiciones y la política de privacidad
          </label>

          <button type="submit" className={styles.btnFull}>Crear cuenta</button>
        </form>

        <p className={styles.bottom}>¿Ya tienes cuenta? <Link to="/login" className={styles.link}>Iniciar sesión</Link></p>
      </div>
    </div>
  )
}
