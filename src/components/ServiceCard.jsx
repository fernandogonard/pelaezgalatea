import { Link } from 'react-router-dom';
import styles from '../styles/components/ServiceCard.module.css';

export function ServiceCard({ service }) {
  return (
    <Link to={`/servicios/${service.slug}`} className={styles.card}>
      <div className={styles.iconBox} style={{ backgroundColor: service.color }}>
        <span className={styles.icon}>{service.icon}</span>
      </div>
      <h3>{service.name}</h3>
      <p>{service.description}</p>
      <span className={styles.link}>Ver más →</span>
    </Link>
  );
}
