import { FaMagnifyingGlass, FaXmark } from 'react-icons/fa6';
import styles from './SearchBar.module.css';

function SearchBar({ value, onChange }) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.icon} aria-hidden="true">
        <FaMagnifyingGlass />
      </span>
      <input
        type="text"
        className={styles.input}
        placeholder="Пошук рецептів..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button className={styles.clear} onClick={() => onChange('')} aria-label="Очистити пошук">
          <FaXmark />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
