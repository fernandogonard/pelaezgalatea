import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link } from 'react-router-dom';
import { getCityBySlug } from '../data/cities';
import { services } from '../data/services';
import { ServiceCard } from '../components/ServiceCard';
import styles from '../styles/pages/CityLanding.module.css';

export function CityLanding() {
  const { citySlug } = useParams();
  const city = getCityBySlug(citySlug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [citySlug]);

  if (!city) {
    return (
      <main className={styles.notFound}>
        <div className={styles.container}>
          <h1>Ciudad no encontrada</h1>
          <Link to="/">Volver al inicio</Link>
        </div>
      </main>
    );
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    'name': 'Odontóloga Pelaez Galatea',
    'description': city.description,
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Rodríguez Peña 1502',
      'addressLocality': 'Mar del Plata',
      'addressRegion': 'Buenos Aires',
      'addressCountry': 'AR'
    },
    'serviceArea': city.name,
    'telephone': '+542216614289'
  };

  return (
    <>
      <Helmet>
        <title>{city.title}</title>
        <meta name="description" content={city.metaDescription} />
        <link rel="canonical" href={`https://pelaezgalatea.com/${citySlug}`} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <main className={styles.cityLanding}>
        <section className={styles.header}>
          <div className={styles.container}>
            <h1>Odontóloga en {city.name}</h1>
            <p>{city.description}</p>
          </div>
        </section>

        <section className={styles.intro}>
          <div className={styles.container}>
            <p>{city.content}</p>
            <p>
              Ubicado en Mar del Plata, nuestro consultorio está a disposición de los pacientes de {city.name}
              y ciudades cercanas. Ofrecemos servicios odontológicos de calidad con profesionalismo y dedicación.
            </p>
          </div>
        </section>

        <section className={styles.services}>
          <div className={styles.container}>
            <h2>Servicios Disponibles</h2>
            <div className={styles.serviceGrid}>
              {services.slice(0, 6).map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>

        <section className={styles.cta}>
          <div className={styles.container}>
            <h2>¿Vivís en {city.name}?</h2>
            <p>Contactanos para conocer cómo podemos ayudarte con tu salud dental</p>
            <a href="https://wa.me/2216614289" target="_blank" rel="noopener noreferrer" className={styles.button}>
              Consultar Disponibilidad
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
