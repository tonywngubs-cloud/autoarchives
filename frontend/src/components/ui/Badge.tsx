import styles from './Badge.module.css';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'verified' | 'flag' | 'pending' | 'info' | 'success' | 'warning' | 'neutral';
  size?: 'sm' | 'md';
  dot?: boolean;
}

export function Badge({ children, variant = 'neutral', size = 'md', dot = false }: BadgeProps) {
  const classNames = [
    styles.badge,
    styles[variant],
    styles[size],
    dot ? styles.withDot : '',
  ].filter(Boolean).join(' ');

  return (
    <span className={classNames}>
      {dot && <span className={styles.dot} aria-hidden="true" />}
      {children}
    </span>
  );
}