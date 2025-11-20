import { useState } from 'react';
import styles from '../styles/components/Gallery.module.css';

export function Gallery({ cases }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  if (!cases || cases.length === 0) {
    return <div className={styles.empty}>No hay casos disponibles</div>;
  }

  const openLightbox = (index) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);

  const goToPrevious = () => {
    setSelectedIndex((prev) => (prev === 0 ? cases.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setSelectedIndex((prev) => (prev === cases.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <div className={styles.gallery}>
        {cases.map((caseItem, index) => (
          <div
            key={caseItem.id}
            className={styles.galleryItem}
            onClick={() => openLightbox(index)}
            role="button"
            tabIndex={0}
            aria-label={`Abrir caso: ${caseItem.title}`}
            onKeyDown={(e) => e.key === 'Enter' && openLightbox(index)}
          >
            <div className={styles.beforeAfterContainer}>
              <div className={styles.before}>
                <img src={caseItem.beforeImage} alt={`Antes: ${caseItem.title}`} loading="lazy" />
                <span className={styles.label}>Antes</span>
              </div>
              <div className={styles.after}>
                <img src={caseItem.afterImage} alt={`Después: ${caseItem.title}`} loading="lazy" />
                <span className={styles.label}>Después</span>
              </div>
            </div>
            <h3>{caseItem.title}</h3>
            <p>{caseItem.description}</p>
            <span className={styles.duration}>{caseItem.duration}</span>
          </div>
        ))}
      </div>

      {selectedIndex !== null && (
        <div className={styles.lightbox} onClick={closeLightbox}>
          <button className={styles.close} onClick={closeLightbox} aria-label="Cerrar">×</button>
          
          <button className={styles.prevBtn} onClick={goToPrevious} aria-label="Anterior">
            ❮
          </button>

          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.beforeAfterContainer}>
              <div className={styles.before}>
                <img src={cases[selectedIndex].beforeImage} alt="Antes" />
                <span className={styles.label}>Antes</span>
              </div>
              <div className={styles.after}>
                <img src={cases[selectedIndex].afterImage} alt="Después" />
                <span className={styles.label}>Después</span>
              </div>
            </div>
            <div className={styles.caseInfo}>
              <h2>{cases[selectedIndex].title}</h2>
              <p>{cases[selectedIndex].description}</p>
              <p><strong>Tratamiento:</strong> {cases[selectedIndex].treatment}</p>
              <p><strong>Duración:</strong> {cases[selectedIndex].duration}</p>
            </div>
          </div>

          <button className={styles.nextBtn} onClick={goToNext} aria-label="Siguiente">
            ❯
          </button>

          <div className={styles.indicator}>
            {selectedIndex + 1} / {cases.length}
          </div>
        </div>
      )}
    </>
  );
}
