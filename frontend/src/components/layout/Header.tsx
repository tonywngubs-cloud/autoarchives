import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import styles from './Header.module.css';

export function Header() {
  const navItems = useMemo(() => [
    { path: '/#check', label: 'Check' },
    { path: '/#how-it-works', label: 'How It Works' },
    { path: '/#about', label: 'About Us' },
  ], []);

  return (
    <header className={styles.header} role="banner">
      <div className={styles.container}>
        <Link to="/" className={styles.logo} aria-label="AutoArchives Home">
          <span className={styles.logoText}>AutoArchives</span>
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {navItems.map(item => (
              <li key={item.path} className={styles.navItem}>
                <a href={item.path} className={styles.navLink}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Link to="/owner" className={styles.ctaPrimary}>
            Owner Portal
          </Link>
        </div>
      </div>
    </header>
  );
}
