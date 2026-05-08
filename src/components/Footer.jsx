import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.brand}>
          <div className={styles.logoRow}>
            <div className={styles.logoIcon}>📈</div>
            <span>global finance</span>
          </div>
        </div>
        <div className={styles.col}>
          <h4>Mercados</h4>
          <Link to="/mercados">Estados Unidos</Link>
          <Link to="/mercados">Europa</Link>
          <Link to="/mercados">Asia</Link>
        </div>
        <div className={styles.col}>
          <h4>Plataforma</h4>
          <Link to="/nosotros">Nosotros</Link>
          <Link to="/registro">Registro</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
        <div className={styles.col}>
          <h4>Contacto</h4>
{/*           <a href="mailto:gomezdavid507@gmial.com">gomezdavid507@gmial.com</a> */}
          <a>gomezdavid507@gmial.com</a>
        </div>
      </div>
      <div className={styles.bottom}>© Global Finance.</div>
    </footer>
  )
}
