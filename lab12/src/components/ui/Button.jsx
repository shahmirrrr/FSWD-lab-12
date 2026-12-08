import styles from './Button.module.css';

export default function Button({
  variant = 'primary', size = 'md', children, className = '', ...rest
}) {
  return (
    <button
      type="button"
      className={`${styles.button} ${styles[variant]} ${styles[size]} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
