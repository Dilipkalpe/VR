import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { propertyApi } from '../services/api';
import PropertyCard from '../components/properties/PropertyCard';
import type { Property } from '../types';
import styles from './HomePage.module.css';

export default function HomePage() {
  const [featured, setFeatured] = useState<Property[]>([]);

  useEffect(() => {
    propertyApi.list({ featured: true, limit: 4 }).then(({ data }) => setFeatured(data.properties));
  }, []);

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <h1 className={styles.heroTitle}>Explore Properties in 3D</h1>
          <p className={styles.heroSub}>
            Immersive virtual tours, AI-powered staging, and construction visualization —
            experience real estate like never before.
          </p>
          <div className={styles.heroActions}>
            <Link to="/properties" className="btn btn-lg" style={{ background: '#fff', color: 'var(--color-primary)' }}>Browse Properties</Link>
            <Link to="/register" className="btn btn-lg btn-accent">Get Started Free</Link>
          </div>
        </div>
      </section>

      <section className={styles.features}>
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center' }}>Platform Features</h2>
          <p className="section-subtitle" style={{ textAlign: 'center' }}>Everything you need for modern real estate exploration</p>
          <div className={styles.featureGrid}>
            {[
              { icon: '🔄', title: '360° Virtual Tours', desc: 'Navigate room-to-room with zoom, pan, and first-person controls' },
              { icon: '🛋️', title: 'Virtual Staging', desc: 'Drag-and-drop furniture with color and finish customization' },
              { icon: '🏗️', title: 'Construction Timeline', desc: 'Track project progress with planned vs completed comparisons' },
              { icon: '🤖', title: 'AI Assistant', desc: 'Smart chatbot and furniture recommendations powered by AI' },
            ].map((f) => (
              <div key={f.title} className={styles.featureCard}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <div className={styles.featureTitle}>{f.title}</div>
                <div className={styles.featureDesc}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.featured}>
        <div className="container">
          <h2 className="section-title">Featured Properties</h2>
          <p className="section-subtitle">Hand-picked listings with virtual tour support</p>
          <div className="grid grid-4">
            {featured.map((p) => <PropertyCard key={p._id} property={p} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link to="/properties" className="btn btn-primary btn-lg">View All Properties</Link>
          </div>
        </div>
      </section>
    </>
  );
}
