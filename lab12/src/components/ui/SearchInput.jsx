import styles from './SearchInput.module.css';

export default function SearchInput({ value, onChange, label, placeholder }) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}
