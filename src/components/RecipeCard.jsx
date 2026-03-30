import { Link } from 'react-router-dom';
import { FaBookmark, FaClock, FaHeart, FaRegBookmark, FaRegHeart } from 'react-icons/fa6';
import styles from './RecipeCard.module.css';

function RecipeCard({ recipe, isFavorite, toggleFavorite, isLiked, likeCount, toggleLike }) {
  return (
    <div className={styles.card}>
      <Link to={`/recipe/${recipe.id}`} className={styles.imageWrap}>
        <img src={recipe.image} alt={recipe.title} className={styles.image} />
        <span className={styles.category}>{recipe.category}</span>
        {isFavorite && (
          <span className={styles.bookmarkBadge}>
            <FaBookmark aria-hidden="true" />
            <span>В закладках</span>
          </span>
        )}
      </Link>
      <div className={styles.body}>
        <Link to={`/recipe/${recipe.id}`}>
          <h3 className={styles.title}>{recipe.title}</h3>
        </Link>
        <p className={styles.description}>{recipe.description}</p>
        <div className={styles.footer}>
          <span className={styles.time}>
            <FaClock aria-hidden="true" />
            <span>{recipe.time} хв</span>
          </span>
          <div className={styles.actions}>
            <button
              className={`${styles.likeBtn} ${isLiked ? styles.liked : ''}`}
              onClick={() => toggleLike(recipe.id)}
              title={isLiked ? 'Прибрати лайк' : 'Поставити лайк'}
            >
              {isLiked ? <FaHeart aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />}
              {likeCount > 0 ? <span>{likeCount}</span> : null}
            </button>
            <button
              className={`${styles.favBtn} ${isFavorite ? styles.favActive : ''}`}
              onClick={() => toggleFavorite(recipe.id)}
              title={isFavorite ? 'Видалити з закладок' : 'Додати в закладки'}
              aria-label={isFavorite ? 'Видалити з закладок' : 'Додати в закладки'}
            >
              {isFavorite ? <FaBookmark aria-hidden="true" /> : <FaRegBookmark aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;
