import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link } from 'react-router-dom';
import { Gallery } from '../components/Gallery';
import { getServiceBySlug } from '../data/services';
import { getCasesByService } from '../data/beforeAfterCases';
import styles from '../styles/pages/ServiceDetail.module.css';

export function ServiceDetail() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  const cases = getCasesByService(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) {
    return (
      <main className={styles.notFound}>
        <h1>Servicio no encontrado</h1>
        <Link to="/servicios">Volver a servicios</Link>
      </main>
    );
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalService',
    'name': service.name,
    'description': service.longDescription,
    'provider': {
      '@type': 'LocalBusiness',
      'name': 'Pelaez Galatea'
    }
  };

  return (
    <>
      <Helmet>
        <title>{service.title} | Pelaez Galatea</title>
        <meta name="description" content={service.metaDescription} />
        <link rel="canonical" href={`https://pelaezgalatea.com/servicios/${service.slug}`} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <main className={styles.serviceDetail}>
        <section className={styles.header}>
          <div className={styles.container}>
            <Link to="/servicios" className={styles.backLink}>← Volver</Link>
            <div className={styles.headerContent}>
              <span className={styles.icon}>{service.icon}</span>
              <h1>{service.name}</h1>
            </div>
          </div>
        </section>

        <section className={styles.content}>
          <div className={styles.container}>
            <div className={styles.description}>
              <p>{service.longDescription}</p>
            </div>

            {cases.length > 0 && (
              <section className={styles.casesSection}>
                <h2>Casos de éxito</h2>
                <Gallery cases={cases} />
              </section>
            )}

            <section className={styles.cta}>
              <h2>¿Te interesa este servicio?</h2>
              <p>Contacta con nosotros para conocer más detalles y opciones.</p>
              <a href="https://wa.me/2216614289?text=Hola, me interesa saber más sobre el servicio de: " className={styles.ctaButton}>
                Consultar por WhatsApp
              </a>
            </section>
          </div>
        </section>
      </main>
    </>
  );
}
