import { Link } from 'react-router-dom';
import styles from '../styles/components/Navbar.module.css';

export function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <span className={styles.icon}>🦷</span>
          Pelaez Galatea
        </Link>
        
        <ul className={styles.menu}>
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/servicios">Servicios</Link></li>
          <li><Link to="/antes-despues">Casos</Link></li>
          <li><Link to="/sobre-mi">Sobre mí</Link></li>
          <li><Link to="/contacto">Contacto</Link></li>
          <li><Link to="/turnos" className={styles.bookingBtn}>Reservar Turno</Link></li>
        </ul>
      </div>
    </nav>
  );
}
