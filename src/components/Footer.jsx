import styles from '../styles/components/Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.section}>
            <h3>Odontóloga Pelaez Galatea</h3>
            <p>Rodríguez Peña 1502, Mar del Plata</p>
            <p>Tel: <a href="tel:2216614289">221-661-4289</a></p>
          </div>

          <div className={styles.section}>
            <h4>Horarios</h4>
            <p>Lunes a Viernes: 9:00 - 18:00</p>
            <p>Sábado: 9:00 - 14:00</p>
          </div>

          <div className={styles.section}>
            <h4>Redes Sociales</h4>
            <div className={styles.social}>
              <a href="https://wa.me/2216614289" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="#" target="_blank" rel="noopener noreferrer">Facebook</a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {year} Pelaez Galatea. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
