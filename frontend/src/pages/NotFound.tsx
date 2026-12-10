import { Link } from 'react-router-dom';
import { Button } from '../components/ui';
import styles from './NotFound.module.css';

export function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <h1 className={styles.code}>404</h1>
        <h2 className={styles.title}>Page Not Found</h2>
        <p className={styles.message}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className={styles.actions}>
          <Link to="/">
            <Button size="lg">Go Home</Button>
          </Link>
          <Link to="/owner">
            <Button size="lg" variant="outline">My Vehicles</Button>
          </Link>
        </div>
        <p className={styles.help}>
          Need help? <Link to="/contact">Contact support</Link>
        </p>
      </div>
    </div>
  );
}