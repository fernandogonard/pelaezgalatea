import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Gallery } from '../components/Gallery';
import { beforeAfterCases } from '../data/beforeAfterCases';
import styles from '../styles/pages/BeforeAfter.module.css';

export function BeforeAfter() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Casos Antes y Después | Pelaez Galatea</title>
        <meta name="description" content="Galería de casos antes y después de nuestros tratamientos odontológicos. Implantes, ortodoncia, estética dental y más." />
      </Helmet>

      <main className={styles.beforeAfterPage}>
        <section className={styles.header}>
          <div className={styles.container}>
            <h1>Nuestros Casos</h1>
            <p>Transformaciones sonrientes</p>
          </div>
        </section>

        <section className={styles.content}>
          <div className={styles.container}>
            <Gallery cases={beforeAfterCases} />
          </div>
        </section>
      </main>
    </>
  );
}
