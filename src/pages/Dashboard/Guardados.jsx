import DashLayout from './DashLayout'
import styles from './DashPages.module.css'

const LISTS = [
  { icon: '📁', color: '#7c3aed', name: 'Mercados Americanos', desc: 'Seguimiento de índices de EE.UU.', items: ['Dow Jones', 'NASDAQ', 'S&P 500'] },
  { icon: '📁', color: '#10b981', name: 'Mercados Europeos',   desc: 'Principales bolsas europeas',     items: ['DAX', 'FTSE 100', 'CAC 40'] },
  { icon: '📁', color: '#a855f7', name: 'Mercados Asiáticos',  desc: 'Índices de Asia-Pacífico',         items: ['Nikkei 225', 'Hang Seng'] },
]

export default function Guardados() {
  return (
    <DashLayout>
      <div className={styles.pageTopRow}>
        <div>
          <div className={styles.pageTitle}>Mercados Guardados</div>
          <div className={styles.pageSub}>Organiza tus mercados en listas personalizadas</div>
        </div>
        <button className={styles.btnBlue}>+ Nueva lista</button>
      </div>

      <div className={styles.statCards}>
        <div className={styles.statCard}><div className={styles.scLabel}>Total de listas</div><div className={styles.scVal}>3</div></div>
        <div className={styles.statCard}><div className={styles.scLabel}>Mercados guardados</div><div className={styles.scVal}>8</div></div>
        <div className={styles.statCard}><div className={styles.scLabel}>Última actualización</div><div className={styles.scVal} style={{ fontSize: '1rem' }}>Hoy, 14:30</div></div>
      </div>

      <div className={styles.smGrid}>
        {LISTS.map(l => (
          <div key={l.name} className={styles.smCard}>
            <div className={styles.smHeader}>
              <span style={{ color: l.color }}>📁</span>
              <div>
                <div className={styles.smName}>{l.name}</div>
                <div className={styles.smDesc}>{l.desc}</div>
              </div>
              <button className={styles.moreBtn}>⋯</button>
            </div>
            {l.items.map(it => <div key={it} className={styles.smItem}>🔖 {it}</div>)}
            <div className={styles.smFooter}>
              <span>{l.items.length} mercados</span>
              <span className={styles.smLink}>Ver detalles →</span>
            </div>
          </div>
        ))}
        <div className={styles.addCard}>
          <div className={styles.addCircle}>+</div>
          <strong>Crear nueva lista</strong>
          <p>Organiza mercados en categorías personalizadas</p>
        </div>
      </div>
    </DashLayout>
  )
}
