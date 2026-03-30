import styles from './CategoryFilter.module.css';

const categories = ['Всі', 'Перші страви', 'Другі страви', 'Десерти', 'Салати', 'Напої'];

function CategoryFilter({ active, onChange }) {
  return (
    <div className={styles.wrapper}>
      {categories.map((cat) => (
        <button
          key={cat}
          className={`${styles.btn} ${active === cat ? styles.active : ''}`}
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
