import styles from './Spinner.module.css';

export default function Spinner({ label = 'Loading...' }) {
  return (
    <div className={styles.wrap} role="status">
      <span className={styles.circle} aria-hidden="true" />
      {label}
    </div>
  );
}
