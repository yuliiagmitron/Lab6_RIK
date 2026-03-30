import { useState } from 'react';
import styles from './RecipeForm.module.css';

const categories = ['Перші страви', 'Другі страви', 'Десерти', 'Салати', 'Напої'];

const isValidUrl = (str) => {
  if (!str) return true;
  try {
    const url = new URL(str);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

const countNonEmptyLines = (text) =>
  text.split('\n').filter((l) => l.trim()).length;

function validateField(name, value, allValues) {
  switch (name) {
    case 'title':
      if (!value.trim()) return 'Введіть назву рецепту';
      if (value.trim().length < 3) return 'Назва має містити щонайменше 3 символи';
      if (value.trim().length > 100) return 'Назва не може перевищувати 100 символів';
      return '';
    case 'time':
      if (!value || Number(value) <= 0) return 'Вкажіть час приготування';
      if (Number(value) > 1440) return 'Час не може перевищувати 1440 хвилин (24 год)';
      if (!Number.isInteger(Number(value))) return 'Час має бути цілим числом';
      return '';
    case 'image':
      if (value.trim() && !isValidUrl(value.trim()))
        return 'Введіть коректний URL (починається з http:// або https://)';
      return '';
    case 'description':
      if (!value.trim()) return 'Додайте опис';
      if (value.trim().length < 10) return 'Опис має містити щонайменше 10 символів';
      if (value.trim().length > 500) return 'Опис не може перевищувати 500 символів';
      return '';
    case 'ingredients':
      if (!value.trim()) return 'Додайте інгредієнти';
      if (countNonEmptyLines(value) < 2) return 'Додайте щонайменше 2 інгредієнти';
      return '';
    case 'steps':
      if (!value.trim()) return 'Додайте кроки приготування';
      if (countNonEmptyLines(value) < 2) return 'Додайте щонайменше 2 кроки';
      return '';
    default:
      return '';
  }
}

function RecipeForm({ initial, onSubmit, submitLabel }) {
  const [title, setTitle] = useState(initial?.title || '');
  const [category, setCategory] = useState(initial?.category || categories[0]);
  const [time, setTime] = useState(initial?.time || '');
  const [image, setImage] = useState(initial?.image || '');
  const [description, setDescription] = useState(initial?.description || '');
  const [ingredients, setIngredients] = useState(
    initial?.ingredients?.join('\n') || ''
  );
  const [steps, setSteps] = useState(initial?.steps?.join('\n') || '');
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleBlur = (name, value) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleChange = (name, value, setter) => {
    setter(value);
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const validate = () => {
    const fields = { title, time, image, description, ingredients, steps };
    const errs = {};
    const allTouched = {};
    for (const [name, value] of Object.entries(fields)) {
      const error = validateField(name, value);
      if (error) errs[name] = error;
      allTouched[name] = true;
    }
    setErrors(errs);
    setTouched(allTouched);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      title: title.trim(),
      category,
      time: Number(time),
      image: image.trim() || 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600',
      description: description.trim(),
      ingredients: ingredients.split('\n').filter((l) => l.trim()),
      steps: steps.split('\n').filter((l) => l.trim()),
    });
  };

  const inputClass = (name) =>
    `${styles.input} ${touched[name] && errors[name] ? styles.inputError : ''} ${touched[name] && !errors[name] ? styles.inputValid : ''}`;

  const textareaClass = (name) =>
    `${styles.textarea} ${touched[name] && errors[name] ? styles.inputError : ''} ${touched[name] && !errors[name] ? styles.inputValid : ''}`;

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label className={styles.label}>
          Назва рецепту *
          {touched.title && !errors.title && <span className={styles.charCount}> ({title.trim().length}/100)</span>}
        </label>
        <input
          className={inputClass('title')}
          value={title}
          onChange={(e) => handleChange('title', e.target.value, setTitle)}
          onBlur={() => handleBlur('title', title)}
          placeholder="Наприклад: Борщ український"
          maxLength={100}
        />
        {touched.title && errors.title && <span className={styles.error}>{errors.title}</span>}
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>Категорія</label>
          <select
            className={styles.input}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Час приготування (хв) *</label>
          <input
            type="number"
            className={inputClass('time')}
            value={time}
            onChange={(e) => handleChange('time', e.target.value, setTime)}
            onBlur={() => handleBlur('time', time)}
            placeholder="60"
            min="1"
            max="1440"
          />
          {touched.time && errors.time && <span className={styles.error}>{errors.time}</span>}
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>URL зображення</label>
        <input
          className={inputClass('image')}
          value={image}
          onChange={(e) => handleChange('image', e.target.value, setImage)}
          onBlur={() => handleBlur('image', image)}
          placeholder="https://..."
        />
        {touched.image && errors.image && <span className={styles.error}>{errors.image}</span>}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>
          Опис *
          {touched.description && !errors.description && <span className={styles.charCount}> ({description.trim().length}/500)</span>}
        </label>
        <textarea
          className={textareaClass('description')}
          value={description}
          onChange={(e) => handleChange('description', e.target.value, setDescription)}
          onBlur={() => handleBlur('description', description)}
          placeholder="Короткий опис страви..."
          rows={3}
          maxLength={500}
        />
        {touched.description && errors.description && <span className={styles.error}>{errors.description}</span>}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>
          Інгредієнти * (кожен з нового рядка)
          {touched.ingredients && !errors.ingredients && (
            <span className={styles.charCount}> ({countNonEmptyLines(ingredients)} шт.)</span>
          )}
        </label>
        <textarea
          className={textareaClass('ingredients')}
          value={ingredients}
          onChange={(e) => handleChange('ingredients', e.target.value, setIngredients)}
          onBlur={() => handleBlur('ingredients', ingredients)}
          placeholder={'500 г борошна\n200 мл молока\n2 яйця'}
          rows={6}
        />
        {touched.ingredients && errors.ingredients && <span className={styles.error}>{errors.ingredients}</span>}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>
          Кроки приготування * (кожен з нового рядка)
          {touched.steps && !errors.steps && (
            <span className={styles.charCount}> ({countNonEmptyLines(steps)} шт.)</span>
          )}
        </label>
        <textarea
          className={textareaClass('steps')}
          value={steps}
          onChange={(e) => handleChange('steps', e.target.value, setSteps)}
          onBlur={() => handleBlur('steps', steps)}
          placeholder={'Замісити тісто.\nДати відпочити 30 хв.\nРозкачати та нарізати.'}
          rows={6}
        />
        {touched.steps && errors.steps && <span className={styles.error}>{errors.steps}</span>}
      </div>

      <button type="submit" className={styles.submit}>
        {submitLabel || 'Зберегти'}
      </button>
    </form>
  );
}

export default RecipeForm;
