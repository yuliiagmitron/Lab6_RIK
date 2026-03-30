import { useNavigate } from 'react-router-dom';
import RecipeForm from '../components/RecipeForm';
import styles from './AddRecipePage.module.css';

function AddRecipePage({ addRecipe }) {
  const navigate = useNavigate();

  const handleSubmit = (data) => {
    const newRecipe = addRecipe(data);
    navigate(`/recipe/${newRecipe.id}`);
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Додати новий рецепт</h1>
      <RecipeForm onSubmit={handleSubmit} submitLabel="Додати рецепт" />
    </div>
  );
}

export default AddRecipePage;
