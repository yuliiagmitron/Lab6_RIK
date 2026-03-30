import { useState } from 'react';
import RecipeCard from '../components/RecipeCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import styles from './HomePage.module.css';

function HomePage({ recipes, favorites, toggleFavorite, likes, toggleLike }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Всі');

  const filtered = recipes.filter((r) => {
    const matchesSearch = r.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'Всі' || r.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className={styles.toolbar}>
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter active={category} onChange={setCategory} />
      </div>
      {filtered.length === 0 ? (
        <p className={styles.empty}>Рецептів не знайдено. Спробуйте змінити пошуковий запит.</p>
      ) : (
        <div className={styles.grid}>
          {filtered.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              isFavorite={favorites.includes(recipe.id)}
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

export default HomePage;
