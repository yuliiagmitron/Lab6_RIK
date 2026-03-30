import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import RecipePage from './pages/RecipePage';
import AddRecipePage from './pages/AddRecipePage';
import EditRecipePage from './pages/EditRecipePage';
import FavoritesPage from './pages/FavoritesPage';
import TopRecipesPage from './pages/TopRecipesPage';
import defaultRecipes from './data/recipes';
import styles from './App.module.css';

function getInitialRecipes() {
  const saved = localStorage.getItem('recipes');
  if (saved) return JSON.parse(saved);
  localStorage.setItem('recipes', JSON.stringify(defaultRecipes));
  return defaultRecipes;
}

function getInitialFavorites() {
  const saved = localStorage.getItem('favorites');
  return saved ? JSON.parse(saved) : [];
}

function getInitialLikes() {
  const saved = localStorage.getItem('likes');
  return saved ? JSON.parse(saved) : {};
}

function App() {
  const [recipes, setRecipes] = useState(getInitialRecipes);
  const [favorites, setFavorites] = useState(getInitialFavorites);
  const [likes, setLikes] = useState(getInitialLikes);

  useEffect(() => {
    localStorage.setItem('recipes', JSON.stringify(recipes));
  }, [recipes]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('likes', JSON.stringify(likes));
  }, [likes]);

  const addRecipe = (recipe) => {
    const newRecipe = { ...recipe, id: Date.now().toString() };
    setRecipes((prev) => [...prev, newRecipe]);
    return newRecipe;
  };

  const updateRecipe = (id, updated) => {
    setRecipes((prev) => prev.map((r) => (r.id === id ? { ...r, ...updated } : r)));
  };

  const deleteRecipe = (id) => {
    setRecipes((prev) => prev.filter((r) => r.id !== id));
    setFavorites((prev) => prev.filter((fid) => fid !== id));
    setLikes((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  const toggleLike = (id) => {
    setLikes((prev) => ({
      ...prev,
      [id]: prev[id] ? 0 : 1,
    }));
  };

  return (
    <div className={styles.app}>
      <Header recipes={recipes} />
      <main className={styles.main}>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                recipes={recipes}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                likes={likes}
                toggleLike={toggleLike}
              />
            }
          />
          <Route
            path="/recipe/:id"
            element={
              <RecipePage
                recipes={recipes}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                deleteRecipe={deleteRecipe}
                likes={likes}
                toggleLike={toggleLike}
              />
            }
          />
          <Route
            path="/add"
            element={<AddRecipePage addRecipe={addRecipe} />}
          />
          <Route
            path="/edit/:id"
            element={<EditRecipePage recipes={recipes} updateRecipe={updateRecipe} />}
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                recipes={recipes}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                likes={likes}
                toggleLike={toggleLike}
              />
            }
          />
          <Route
            path="/top"
            element={
              <TopRecipesPage
                recipes={recipes}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                likes={likes}
                toggleLike={toggleLike}
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
