import { Link } from 'react-router-dom';
import type { Property } from '../../types';
import { formatPrice, statusLabel } from '../../utils/formatters';
import styles from './PropertyCard.module.css';

interface Props {
  property: Property;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
}

export default function PropertyCard({ property, isFavorite, onToggleFavorite }: Props) {
  return (
    <Link to={`/properties/${property._id}`} className={`card ${styles.card}`}>
      <div className={styles.imageWrap}>
        <img src={property.images[0] || 'https://via.placeholder.com/400x250'} alt={property.title} className={styles.image} loading="lazy" />
        <div className={styles.badges}>
          <span className={`badge badge-${property.status}`}>{statusLabel(property.status)}</span>
          {property.featured && <span className={styles.featured}>Featured</span>}
        </div>
        {onToggleFavorite && (
          <button
            className={`${styles.favorite} ${isFavorite ? styles.favoriteActive : ''}`}
            onClick={(e) => { e.preventDefault(); onToggleFavorite(property._id); }}
            aria-label="Toggle favorite"
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        )}
      </div>
      <div className={styles.body}>
        <div className={styles.price}>{formatPrice(property.price, property.currency)}</div>
        <h3 className={styles.title}>{property.title}</h3>
        <p className={styles.location}>{property.location.city}, {property.location.state}</p>
        <div className={styles.features}>
          {property.features.bedrooms > 0 && <span>🛏 {property.features.bedrooms} bed</span>}
          <span>🚿 {property.features.bathrooms} bath</span>
          <span>📐 {property.features.area} {property.features.areaUnit}</span>
        </div>
      </div>
    </Link>
  );
}
