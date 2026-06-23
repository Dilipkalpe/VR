import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import styles from './Header.module.css';

export default function Header() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>🏠</span>
          RealEstate VR
        </Link>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
          <NavLink to="/" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`} end onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/properties" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`} onClick={() => setMenuOpen(false)}>Properties</NavLink>
          {user && <NavLink to="/favorites" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`} onClick={() => setMenuOpen(false)}>Favorites</NavLink>}
          {user?.role === 'admin' && <NavLink to="/admin" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`} onClick={() => setMenuOpen(false)}>Dashboard</NavLink>}
        </nav>

        <div className={styles.actions}>
          {user ? (
            <>
              <span className={styles.userName}>{user.name}</span>
              <button className="btn btn-secondary btn-sm" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
            </>
          )}
          <button className={styles.menuBtn} onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">☰</button>
        </div>
      </div>
    </header>
  );
}
