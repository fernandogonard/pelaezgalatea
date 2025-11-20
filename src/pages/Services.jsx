import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { ServiceCard } from '../components/ServiceCard';
import { services } from '../data/services';
import styles from '../styles/pages/Services.module.css';

export function Services() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Servicios Odontológicos | Pelaez Galatea | Mar del Plata</title>
        <meta name="description" content="Todos nuestros servicios odontológicos: implantes, ortodoncia, limpieza, blanqueamiento y más en Mar del Plata." />
      </Helmet>

      <main className={styles.servicesPage}>
        <section className={styles.header}>
          <div className={styles.container}>
            <h1>Nuestros Servicios</h1>
            <p>Odontología integral para toda la familia</p>
          </div>
        </section>

        <section className={styles.content}>
          <div className={styles.container}>
            <div className={styles.serviceGrid}>
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
