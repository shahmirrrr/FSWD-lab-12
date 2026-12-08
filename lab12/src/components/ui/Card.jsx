import styles from './Card.module.css';

export default function Card({ title, children, footer }) {
  return (
    <article className={styles.card}>
      {title != null && <h3 className={styles.title}>{title}</h3>}
      <div>{children}</div>
      {footer != null && <footer className={styles.footer}>{footer}</footer>}
    </article>
  );
}
