import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import styles from './About.module.css'

export default function About() {
  return (
    <div>
      <Navbar />

      <div className={styles.hero}>
        <h1>Sobre global finance</h1>
        <p>Una plataforma educativa e informativa para el seguimiento de mercados financieros globales</p>
      </div>

      <div className={styles.cards}>
        <div className={styles.card}>
          <div className={styles.icon} style={{ background: 'linear-gradient(135deg,#7c3aed,#a855f7)' }}>🎯</div>
          <h3>Nuestro Objetivo</h3>
          <p>Proporcionar acceso fácil y comprensible a información de los principales mercados del mundo. el acceso a datos financieros para estudiantes y entusiastas de las finanzas.</p>
        </div>
        <div className={styles.card}>
          <div className={styles.icon} style={{ background: 'linear-gradient(135deg,#059669,#10b981)' }}>🌐</div>
          <h3>Alcance Global</h3>
          <p>Cubrimos los principales índices de América, Europa y Asia. Desde el Dow Jones hasta el Nikkei 225.</p>
        </div>
      </div>

      <div className={styles.descBox}>
        <h2>Descripción del Proyecto</h2>
        <p><strong>global finance</strong> es una plataforma web diseñada con un enfoque educativo e informativo que permite a los usuarios realizar el seguimiento de las principales bolsas de valores del mundo.</p>
        <p>El proyecto nace de la necesidad de centralizar información financiera dispersa en múltiples fuentes, presentándola de manera clara y accesible para cualquier usuario, independientemente de su nivel de experiencia financiera.</p>
      </div>

      <div className={styles.impSection}>
        <h2>Importancia de los Mercados Financieros</h2>
        <div className={styles.impCards}>
          {[
            { title: 'Indicador Económico', body: 'Los mercados bursátiles reflejan la salud económica de países y regiones, siendo termómetros clave para inversores y gobiernos.' },
            { title: 'Oportunidades de Inversión', body: 'Entender los mercados permite identificar oportunidades de inversión y tomar decisiones financieras más informadas.' },
            { title: 'Educación Financiera', body: 'El seguimiento de mercados es fundamental para desarrollar cultura financiera y comprender la economía global.' },
          ].map(c => (
            <div key={c.title} className={styles.impCard}>
              <h4>{c.title}</h4>
              <p>{c.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.techSection}>
        <div className={styles.techIcon}>{'</>'}</div>
        <h2>Tecnologías Utilizadas</h2>
        <p>construi esta pagina con react para una mejor experecia interactiva para estudiantes y personas que quieran conocer mas</p>
        <div className={styles.techCards}>
          {[
            { icon: '⚛️', name: 'React', desc: 'Framework UI' },
            { icon: '🎨', name: 'CSS Modules', desc: 'Estilos' },
            { icon: '📈', name: 'Recharts', desc: 'Visualización' },
            { icon: '🚀', name: 'React Router', desc: 'Navegación' },
          ].map(t => (
            <div key={t.name} className={styles.techCard}>
              <div className={styles.techEmoji}>{t.icon}</div>
              <div className={styles.techName}>{t.name}</div>
              <div className={styles.techDesc}>{t.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}
