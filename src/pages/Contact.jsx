import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import styles from '../styles/pages/Contact.module.css';

export function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Contacto | Pelaez Galatea | Mar del Plata</title>
        <meta name="description" content="Contacta con Pelaez Galatea en Mar del Plata. Dirección, teléfono, horarios y formulario de contacto." />
      </Helmet>

      <main className={styles.contactPage}>
        <section className={styles.header}>
          <div className={styles.container}>
            <h1>Contacto</h1>
          </div>
        </section>

        <section className={styles.content}>
          <div className={styles.container}>
            <div className={styles.contactGrid}>
              <div className={styles.info}>
                <h2>Información de Contacto</h2>

                <div className={styles.infoItem}>
                  <h3>📍 Dirección</h3>
                  <p>Rodríguez Peña 1502</p>
                  <p>Mar del Plata, Buenos Aires</p>
                  <p>Argentina</p>
                </div>

                <div className={styles.infoItem}>
                  <h3>📞 Teléfono</h3>
                  <a href="tel:2216614289">221-661-4289</a>
                </div>

                <div className={styles.infoItem}>
                  <h3>⏰ Horarios de Atención</h3>
                  <p><strong>Lunes a Viernes:</strong> 9:00 - 18:00</p>
                  <p><strong>Sábado:</strong> 9:00 - 14:00</p>
                  <p><strong>Domingos:</strong> Cerrado</p>
                </div>

                <div className={styles.infoItem}>
                  <h3>💬 Redes Sociales</h3>
                  <a href="https://wa.me/2216614289" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                </div>

                <div className={styles.map}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3134.5678901234!2d-57.5575!3d-38.0055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a2e5e5e5e5e5e5%3A0x1234567890abcdef!2sRodriguez%20Peña%201502%2C%20Mar%20del%20Plata!5e0!3m2!1ses!2sar!4v1234567890"
                    width="100%"
                    height="400"
                    style={{ border: 0, borderRadius: '8px' }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación del consultorio"
                  />
                </div>
              </div>

              <div className={styles.form}>
                <h2>Formulario de Contacto</h2>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  alert('Pronto tendrás más opciones de contacto aquí. Por ahora, usa WhatsApp o el teléfono.');
                }}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name">Nombre</label>
                    <input type="text" id="name" name="name" required />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" required />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="phone">Teléfono</label>
                    <input type="tel" id="phone" name="phone" required />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="message">Mensaje</label>
                    <textarea id="message" name="message" rows="5" required></textarea>
                  </div>

                  <button type="submit" className={styles.submitBtn}>Enviar</button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
