import styles from './LoadingSpinner.module.css';

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  ariaLabel?: string;
}

export function LoadingSpinner({ size = 'md', ariaLabel = 'Loading' }: LoadingSpinnerProps) {
  return (
    <div
      className={`${styles.spinner} ${styles[size]}`}
      role="status"
      aria-label={ariaLabel}
    >
      <span className={styles.srOnly}>{ariaLabel}</span>
    </div>
  );
}

export function LoadingOverlay({ children, isLoading, ariaLabel = 'Loading content' }: {
  children: React.ReactNode;
  isLoading: boolean;
  ariaLabel?: string;
}) {
  return (
    <div className={styles.overlay} aria-busy={isLoading} aria-live="polite" aria-label={ariaLabel}>
      {children}
      {isLoading && (
        <div className={styles.overlayContent}>
          <LoadingSpinner size="lg" ariaLabel={ariaLabel} />
        </div>
      )}
    </div>
  );
}