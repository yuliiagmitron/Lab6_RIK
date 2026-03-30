import { useParams, useNavigate } from 'react-router-dom';
import RecipeForm from '../components/RecipeForm';
import styles from './EditRecipePage.module.css';

function EditRecipePage({ recipes, updateRecipe }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const recipe = recipes.find((r) => r.id === id);

  if (!recipe) {
    return <p className={styles.notFound}>Рецепт не знайдено.</p>;
  }

  const handleSubmit = (data) => {
    updateRecipe(id, data);
    navigate(`/recipe/${id}`);
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Редагувати: {recipe.title}</h1>
      <RecipeForm initial={recipe} onSubmit={handleSubmit} submitLabel="Зберегти зміни" />
    </div>
  );
}

export default EditRecipePage;
