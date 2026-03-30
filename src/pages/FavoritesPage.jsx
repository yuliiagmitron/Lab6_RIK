import { FaBookmark } from 'react-icons/fa6';
import RecipeCard from '../components/RecipeCard';
import styles from './FavoritesPage.module.css';

function FavoritesPage({ recipes, favorites, toggleFavorite, likes, toggleLike }) {
  const favoriteRecipes = recipes.filter((r) => favorites.includes(r.id));

  return (
    <div>
      <h1 className={styles.title}>
        <FaBookmark aria-hidden="true" />
        <span>Закладки</span>
      </h1>
      {favoriteRecipes.length === 0 ? (
        <p className={styles.empty}>
          У вас ще немає закладок. Натисніть на іконку закладки на картці рецепту, щоб додати його сюди.
        </p>
      ) : (
        <div className={styles.grid}>
          {favoriteRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              isFavorite={true}
              toggleFavorite={toggleFavorite}
              isLiked={!!likes[recipe.id]}
              likeCount={likes[recipe.id] || 0}
              toggleLike={toggleLike}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default FavoritesPage;
