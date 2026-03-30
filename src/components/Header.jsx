import { NavLink, useNavigate } from 'react-router-dom';
import { FaBookmark, FaDice, FaPlus, FaTrophy, FaUtensils } from 'react-icons/fa6';
import styles from './Header.module.css';

function Header({ recipes }) {
  const navigate = useNavigate();

  const handleRandom = () => {
    if (!recipes || recipes.length === 0) return;
    const random = recipes[Math.floor(Math.random() * recipes.length)];
    navigate(`/recipe/${random.id}`);
  };

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.logo}>
          <FaUtensils aria-hidden="true" />
          <span>Кулінарна книга</span>
        </NavLink>
        <nav className={styles.nav}>
          <NavLink to="/add" className={({ isActive }) => isActive ? styles.active : ''}>
            <FaPlus aria-hidden="true" />
            <span>Додати рецепт</span>
          </NavLink>
          <NavLink to="/favorites" className={({ isActive }) => isActive ? styles.active : ''}>
            <FaBookmark aria-hidden="true" />
            <span>Закладки</span>
          </NavLink>
          <NavLink to="/top" className={({ isActive }) => isActive ? styles.active : ''}>
            <FaTrophy aria-hidden="true" />
            <span>Топ рецептів</span>
          </NavLink>
          <button className={styles.randomBtn} onClick={handleRandom}>
            <FaDice aria-hidden="true" />
            <span>Рандомний рецепт</span>
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
