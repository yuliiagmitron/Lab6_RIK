import { FaRegHeart, FaTrophy } from 'react-icons/fa6';
import RecipeCard from '../components/RecipeCard';
import styles from './TopRecipesPage.module.css';

function TopRecipesPage({ recipes, favorites, toggleFavorite, likes, toggleLike }) {
  const topRecipes = [...recipes]
    .filter((r) => (likes[r.id] || 0) > 0)
    .sort((a, b) => (likes[b.id] || 0) - (likes[a.id] || 0));

  return (
    <div>
      <h1 className={styles.title}>
        <FaTrophy aria-hidden="true" />
        <span>Топ рецептів</span>
      </h1>
      <p className={styles.subtitle}>Рецепти, які отримали найбільше вподобань</p>
      {topRecipes.length === 0 ? (
        <p className={styles.empty}>
          Ще немає рецептів з вподобаннями. Натисніть <FaRegHeart aria-hidden="true" /> на рецепті, щоб він з'явився тут.
        </p>
      ) : (
        <div className={styles.list}>
          {topRecipes.map((recipe, index) => (
            <div key={recipe.id} className={styles.item}>
              <span className={styles.rank}>#{index + 1}</span>
              <div className={styles.cardWrap}>
                <RecipeCard
                  recipe={recipe}
                  isFavorite={favorites.includes(recipe.id)}
                  toggleFavorite={toggleFavorite}
                  isLiked={!!likes[recipe.id]}
                  likeCount={likes[recipe.id] || 0}
                  toggleLike={toggleLike}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TopRecipesPage;
