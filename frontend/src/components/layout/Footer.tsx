import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <div className={styles.brand}>🏠 RealEstate VR</div>
            <p className={styles.desc}>
              Immersive virtual tours, AI-powered staging, and construction visualization for modern real estate.
              Built with Three.js — AR/VR ready.
            </p>
          </div>
          <div>
            <div className={styles.colTitle}>Explore</div>
            <Link to="/properties" className={styles.link}>All Properties</Link>
            <Link to="/properties?featured=true" className={styles.link}>Featured Listings</Link>
            <Link to="/properties?status=under-construction" className={styles.link}>Under Construction</Link>
          </div>
          <div>
            <div className={styles.colTitle}>Features</div>
            <span className={styles.link}>360° Virtual Tours</span>
            <span className={styles.link}>Virtual Staging</span>
            <span className={styles.link}>AI Chat Assistant</span>
          </div>
          <div>
            <div className={styles.colTitle}>Account</div>
            <Link to="/login" className={styles.link}>Login</Link>
            <Link to="/register" className={styles.link}>Register</Link>
            <Link to="/favorites" className={styles.link}>Wishlist</Link>
          </div>
        </div>
        <div className={styles.bottom}>© 2026 RealEstate VR Platform. All rights reserved.</div>
      </div>
    </footer>
  );
}
