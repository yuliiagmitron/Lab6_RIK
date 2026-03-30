import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  FaArrowLeft,
  FaBookmark,
  FaClock,
  FaHeart,
  FaPenToSquare,
  FaRegBookmark,
  FaRegHeart,
  FaTrashCan,
} from 'react-icons/fa6';
import styles from './RecipePage.module.css';

function RecipePage({ recipes, favorites, toggleFavorite, deleteRecipe, likes, toggleLike }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const recipe = recipes.find((r) => r.id === id);

  if (!recipe) {
    return <p className={styles.notFound}>Рецепт не знайдено.</p>;
  }

  const isFavorite = favorites.includes(recipe.id);
  const isLiked = !!likes[recipe.id];
  const likeCount = likes[recipe.id] || 0;

  const handleDelete = () => {
    if (window.confirm('Ви впевнені, що хочете видалити цей рецепт?')) {
      deleteRecipe(recipe.id);
      navigate('/');
    }
  };

  return (
    <div className={styles.page}>
      <button className={styles.back} onClick={() => navigate(-1)}>
        <FaArrowLeft aria-hidden="true" />
        <span>Назад</span>
      </button>

      <div className={styles.hero}>
        <img src={recipe.image} alt={recipe.title} className={styles.image} />
        <div className={styles.overlay}>
          <span className={styles.category}>{recipe.category}</span>
          <h1 className={styles.title}>{recipe.title}</h1>
          <span className={styles.time}>
            <FaClock aria-hidden="true" />
            <span>{recipe.time} хв</span>
          </span>
        </div>
      </div>

      <div className={styles.actions}>
        <button
          className={`${styles.actionBtn} ${isLiked ? styles.likeActive : ''}`}
          onClick={() => toggleLike(recipe.id)}
        >
          {isLiked ? <FaHeart aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />}
          <span>{isLiked ? 'Вподобано' : 'Вподобати'}</span>
          {likeCount > 0 ? <span>({likeCount})</span> : null}
        </button>
        <button
          className={`${styles.actionBtn} ${isFavorite ? styles.favActive : ''}`}
          onClick={() => toggleFavorite(recipe.id)}
        >
          {isFavorite ? <FaBookmark aria-hidden="true" /> : <FaRegBookmark aria-hidden="true" />}
          <span>{isFavorite ? 'В закладках' : 'В закладки'}</span>
        </button>
        <Link to={`/edit/${recipe.id}`} className={styles.actionBtn}>
          <FaPenToSquare aria-hidden="true" />
          <span>Редагувати</span>
        </Link>
        <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={handleDelete}>
          <FaTrashCan aria-hidden="true" />
          <span>Видалити</span>
        </button>
      </div>

      <p className={styles.description}>{recipe.description}</p>

      <div className={styles.sections}>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Інгредієнти</h2>
          <ul className={styles.ingredientList}>
            {recipe.ingredients.map((item, i) => (
              <li key={i} className={styles.ingredient}>{item}</li>
            ))}
          </ul>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Приготування</h2>
          <ol className={styles.stepList}>
            {recipe.steps.map((step, i) => (
              <li key={i} className={styles.step}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export default RecipePage;
