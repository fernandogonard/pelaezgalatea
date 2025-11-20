import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ServiceCard } from '../components/ServiceCard';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { services } from '../data/services';
import styles from '../styles/pages/Home.module.css';

export function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    'name': 'Odontóloga Pelaez Galatea',
    'image': 'https://pelaezgalatea.com/logo.jpg',
    'description': 'Servicios odontológicos profesionales en Mar del Plata',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Rodríguez Peña 1502',
      'addressLocality': 'Mar del Plata',
      'addressRegion': 'Buenos Aires',
      'addressCountry': 'AR'
    },
    'telephone': '+542216614289',
    'url': 'https://pelaezgalatea.com',
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        'opens': '09:00',
        'closes': '18:00'
      },
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': 'Saturday',
        'opens': '09:00',
        'closes': '14:00'
      }
    ],
    'areaServed': ['Mar del Plata', 'Necochea', 'Tandil', 'Pinamar', 'Cariló', 'Miramar', 'Batán'],
    'priceRange': '$$'
  };

  return (
    <>
      <Helmet>
        <title>Odontóloga Pelaez Galatea | Mar del Plata | Servicios Dentales</title>
        <meta name="description" content="Odontóloga profesional en Mar del Plata. Servicios integrales: implantes, ortodoncia, estética dental. Reservá tu turno." />
        <meta name="keywords" content="odontóloga, dentista, Mar del Plata, implantes, ortodoncia, estética dental" />
        <link rel="canonical" href="https://pelaezgalatea.com" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <main>
        {/* Hero */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <h1>Sonríe con Confianza</h1>
            <p>Odontología profesional en Mar del Plata con más de 15 años de experiencia</p>
            <div className={styles.ctaButtons}>
              <Link to="/turnos" className={styles.primaryBtn}>
                Reservar Turno
              </Link>
              <a href="https://wa.me/2216614289" target="_blank" rel="noopener noreferrer" className={styles.secondaryBtn}>
                Contactar por WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* About Quick */}
        <section className={styles.aboutQuick}>
          <div className={styles.container}>
            <h2>¿Por qué elegirnos?</h2>
            <div className={styles.features}>
              <div className={styles.feature}>
                <span className={styles.emoji}>👨‍⚕️</span>
                <h3>Profesionalismo</h3>
                <p>Más de 15 años de experiencia en odontología integral</p>
              </div>
              <div className={styles.feature}>
                <span className={styles.emoji}>✨</span>
                <h3>Tecnología Moderna</h3>
                <p>Equipamiento de última generación para mejores resultados</p>
              </div>
              <div className={styles.feature}>
                <span className={styles.emoji}>💼</span>
                <h3>Ambiente Profesional</h3>
                <p>Consultorio moderno y cómodo en el centro de Mar del Plata</p>
              </div>
              <div className={styles.feature}>
                <span className={styles.emoji}>😊</span>
                <h3>Atención Personalizada</h3>
                <p>Cada paciente recibe un plan de tratamiento personalizado</p>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className={styles.services}>
          <div className={styles.container}>
            <h2>Nuestros Servicios</h2>
            <div className={styles.serviceGrid}>
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.cta}>
          <div className={styles.container}>
            <h2>¿Necesitás atención dental?</h2>
            <p>Contáctanos hoy y agenda tu consulta sin compromiso</p>
            <div className={styles.contactOptions}>
              <div className={styles.option}>
                <h4>📍 Ubicación</h4>
                <p>Rodríguez Peña 1502</p>
                <p>Mar del Plata</p>
              </div>
              <div className={styles.option}>
                <h4>📞 Teléfono</h4>
                <a href="tel:2216614289">221-661-4289</a>
              </div>
              <div className={styles.option}>
                <h4>💬 WhatsApp</h4>
                <a href="https://wa.me/2216614289" target="_blank" rel="noopener noreferrer">
                  Enviar mensaje
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <WhatsAppButton />
    </>
  );
}
