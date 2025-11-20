import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import styles from '../styles/pages/About.module.css';

export function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Sobre la Odontóloga Pelaez Galatea | Mar del Plata</title>
        <meta name="description" content="Conoce a la Dra. Pelaez Galatea, odontóloga especialista con más de 15 años de experiencia en Mar del Plata." />
      </Helmet>

      <main className={styles.aboutPage}>
        <section className={styles.header}>
          <div className={styles.container}>
            <h1>Sobre Mí</h1>
          </div>
        </section>

        <section className={styles.content}>
          <div className={styles.container}>
            <div className={styles.aboutContent}>
              <div className={styles.text}>
                <h2>Dra. Pelaez Galatea</h2>
                <p>
                  Soy odontóloga profesional con más de 15 años de experiencia en el cuidado integral de la salud bucal.
                  Mi compromiso es brindarte servicios de calidad en un ambiente cómodo y profesional.
                </p>

                <h3>Formación Profesional</h3>
                <ul>
                  <li>Licenciada en Odontología - Universidad de Mar del Plata</li>
                  <li>Especialización en Implantología</li>
                  <li>Postgrado en Estética Dental</li>
                  <li>Certificación en Ortodoncia</li>
                </ul>

                <h3>Experiencia</h3>
                <p>
                  A lo largo de mi carrera, he tenido el honor de tratar a miles de pacientes,
                  brindando soluciones personalizadas para cada necesidad dental. Realizo constantemente
                  actualizaciones en las últimas técnicas y tecnologías odontológicas.
                </p>

                <h3>Filosofía de Trabajo</h3>
                <p>
                  Creo que la clave para una buena salud bucal es la prevención y la educación del paciente.
                  Por eso, dedico tiempo a explicar cada tratamiento y a enseñar prácticas de higiene adecuadas.
                  Mi objetivo es que cada paciente tenga una sonrisa saludable y hermosa.
                </p>

                <h3>Membresías y Afiliaciones</h3>
                <ul>
                  <li>Colegio de Odontólogos de Buenos Aires</li>
                  <li>Asociación Odontológica Argentina</li>
                  <li>Sociedad Argentina de Implantología</li>
                </ul>
              </div>

              <div className={styles.sidebar}>
                <div className={styles.contactCard}>
                  <h3>¿Querés conocerme?</h3>
                  <p>Agende una consulta y conversemos sobre tu salud dental.</p>
                  <a href="https://wa.me/2216614289" target="_blank" rel="noopener noreferrer" className={styles.button}>
                    Contactar
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
