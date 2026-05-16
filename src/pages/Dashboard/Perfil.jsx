import { useState } from 'react'
import { useAuth } from '../../AuthContext'
import DashLayout from './DashLayout'
import styles from './DashPages.module.css'

export default function Perfil() {
  const { user, updateProfile } = useAuth()

  const [name, setName] = useState(user?.name || '')
  const [email] = useState(user?.email || '')
  const [phone, setPhone] = useState(user?.phone || '')
  const [location, setLocation] = useState(user?.location || '')
  const [birthdate, setBirthdate] = useState(user?.birthdate || '')
  const [saved, setSaved] = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    updateProfile({ name, phone, location, birthdate })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const handleCancel = () => {
    setName(user?.name || '')
    setPhone(user?.phone || '')
    setLocation(user?.location || '')
    setBirthdate(user?.birthdate || '')
  }

  const initials = user?.initials || name.split(' ').filter(Boolean).map(n => n[0]).join('').slice(0, 2).toUpperCase() || '?'

  return (
    <DashLayout>
      <div className={styles.pageTitle}>Perfil de Usuario</div>
      <div className={styles.pageSub}>Gestiona tu información personal y preferencias</div>

      <div className={styles.whiteCard}>
        <div className={styles.profileHeader}>
          <div className={styles.bigAvatar}>{initials}</div>
          <div>
            <h3 className={styles.profileName}>{user?.name || ''}</h3>
            <p className={styles.profileEmail}>{user?.email || ''}</p>
            <div className={styles.profileActions}>
              <button className={styles.btnBlue}>Cambiar foto</button>
              <button className={styles.btnGhost}>Eliminar</button>
            </div>
          </div>
        </div>

        <form onSubmit={handleSave}>
          <div className={styles.formGrid}>
            <div className={styles.formField}>
              <label>Nombre completo</label>
              <div className={styles.inputBox}>
                <span>👤</span>
                <input value={name} onChange={e => setName(e.target.value)} placeholder="Tu nombre completo" required />
              </div>
            </div>
            <div className={styles.formField}>
              <label>Correo electrónico</label>
              <div className={styles.inputBox}>
                <span>✉️</span>
                <input value={email} readOnly style={{ opacity: 0.6, cursor: 'not-allowed' }} />
              </div>
            </div>
            <div className={styles.formField}>
              <label>Teléfono</label>
              <div className={styles.inputBox}>
                <span>📞</span>
                <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Tu número de teléfono" />
              </div>
            </div>
            <div className={styles.formField}>
              <label>Ubicación</label>
              <div className={styles.inputBox}>
                <span>📍</span>
                <input value={location} onChange={e => setLocation(e.target.value)} placeholder="Ciudad, País" />
              </div>
            </div>
            <div className={styles.formField}>
              <label>Fecha de nacimiento</label>
              <div className={styles.inputBox}>
                <span>📅</span>
                <input value={birthdate} onChange={e => setBirthdate(e.target.value)} placeholder="DD/MM/AAAA" />
              </div>
            </div>
          </div>

          <div className={styles.saveRow}>
            <button type="submit" className={styles.btnBlue}>
              {saved ? '✅ Guardado' : '💾 Guardar cambios'}
            </button>
            <button type="button" className={styles.btnGhost} onClick={handleCancel}>Cancelar</button>
          </div>
        </form>
      </div>
    </DashLayout>
  )
}
