import DashLayout from './DashLayout'
import styles from './DashPages.module.css'

export default function Perfil() {
  return (
    <DashLayout>
      <div className={styles.pageTitle}>Perfil de Usuario</div>
      <div className={styles.pageSub}>Gestiona tu información personal y preferencias</div>

      <div className={styles.whiteCard}>
        <div className={styles.profileHeader}>
          <div className={styles.bigAvatar}>JG</div>
          <div>
            <h3 className={styles.profileName}>Juan david gomez</h3>
            <p className={styles.profileEmail}>juangomez@email.com</p>
            <div className={styles.profileActions}>
              <button className={styles.btnBlue}>Cambiar foto</button>
              <button className={styles.btnGhost}>Eliminar</button>
            </div>
          </div>
        </div>

        <div className={styles.formGrid}>
          {[
            { label: 'Nombre completo',    icon: '👤', value: 'Juan david gomez' },
            { label: 'Correo electrónico', icon: '✉️', value: 'juangomez@email.com' },
            { label: 'Teléfono',           icon: '📞', value: '3215917045' },
            { label: 'Ubicación',          icon: '📍', value: 'Manizales, Colombia' },
            { label: 'Fecha de nacimiento',icon: '📅', value: '01/01/2005' },
          ].map(f => (
            <div key={f.label} className={styles.formField}>
              <label>{f.label}</label>
              <div className={styles.inputBox}>
                <span>{f.icon}</span>
                <input defaultValue={f.value} />
              </div>
            </div>
          ))}
        </div>

        <div className={styles.saveRow}>
          <button className={styles.btnBlue}>💾 Guardar cambios</button>
          <button className={styles.btnGhost}>Cancelar</button>
        </div>
      </div>
    </DashLayout>
  )
}
