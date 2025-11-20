import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import styles from '../styles/pages/Booking.module.css';

export function Booking() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Reservar Turno | Pelaez Galatea</title>
        <meta name="description" content="Reserva tu turno con Pelaez Galatea. Atención odontológica profesional en Mar del Plata." />
      </Helmet>

      <main className={styles.bookingPage}>
        <section className={styles.header}>
          <div className={styles.container}>
            <h1>Reservar Turno</h1>
          </div>
        </section>

        <section className={styles.content}>
          <div className={styles.container}>
            <div className={styles.bookingOptions}>
              <div className={styles.option}>
                <h2>📞 Por Teléfono</h2>
                <p>Llamanos directamente a:</p>
                <a href="tel:2216614289" className={styles.button}>221-661-4289</a>
                <p className={styles.info}>Lunes a Viernes: 9:00 - 18:00 | Sábado: 9:00 - 14:00</p>
              </div>

              <div className={styles.option}>
                <h2>💬 Por WhatsApp</h2>
                <p>Envíanos un mensaje y responderemos pronto:</p>
                <a href="https://wa.me/2216614289?text=Hola, quisiera reservar un turno" target="_blank" rel="noopener noreferrer" className={styles.button}>
                  Escribir por WhatsApp
                </a>
              </div>

              <div className={styles.option}>
                <h2>🏢 Presencial</h2>
                <p>Visítanos en nuestro consultorio:</p>
                <address>
                  Rodríguez Peña 1502<br />
                  Mar del Plata, Buenos Aires
                </address>
              </div>
            </div>

            <div className={styles.info}>
              <h3>✅ Información Importante</h3>
              <ul>
                <li>Los turnos se asignan según disponibilidad</li>
                <li>Primera consulta: Se realiza diagnóstico y presupuesto</li>
                <li>Aceptamos múltiples formas de pago</li>
                <li>Ofrecemos planes de financiación</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
