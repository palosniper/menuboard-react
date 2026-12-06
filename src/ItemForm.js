import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  createItem,
  getCategories,
  getItem,
  updateItem,
} from './menuService';

// One form for both adding and editing.
// If the URL has an itemId, the form is in edit mode.
const ItemForm = () => {
  const { itemId } = useParams();
  const editing = Boolean(itemId);
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [calories, setCalories] = useState('');
  const [inStock, setInStock] = useState(true);
  const [imageUrl, setImageUrl] = useState('');

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [errors, setErrors] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setLoadError('');
      try {
        const loadedCategories = await getCategories();
        if (cancelled) return;
        setCategories(loadedCategories);

        if (editing) {
          const item = await getItem(itemId);
          if (cancelled) return;
          setCategoryId(String(item.categoryId));
          setName(item.name);
          setDescription(item.description || '');
          setPrice(String(item.price));
          setCalories(
            item.calories === null || item.calories === undefined
              ? ''
              : String(item.calories)
          );
          setInStock(Boolean(item.inStock));
          setImageUrl(item.imageUrl || '');
        }
      } catch (err) {
        if (cancelled) return;
        if (err.response && err.response.status === 404) {
          setLoadError('That menu item was not found.');
        } else {
          setLoadError('Could not load the form. Check that the API is running.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [itemId, editing]);

  const validate = () => {
    const problems = [];
    if (!categoryId) problems.push('Category is required.');
    if (!name.trim()) problems.push('Name is required.');
    if (name.length > 100) problems.push('Name must be 100 characters or less.');
    if (description.length > 500) {
      problems.push('Description must be 500 characters or less.');
    }
    if (price === '' || Number(price) < 0 || Number.isNaN(Number(price))) {
      problems.push('Price is required and must be 0 or more.');
    }
    if (calories !== '' && (!Number.isInteger(Number(calories)) || Number(calories) < 0)) {
      problems.push('Calories must be a whole number.');
    }
    if (imageUrl.length > 300) {
      problems.push('Image URL must be 300 characters or less.');
    }
    return problems;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const problems = validate();
    setErrors(problems);
    if (problems.length > 0) return;

    const item = {
      categoryId: Number(categoryId),
      name: name.trim(),
      description: description.trim() === '' ? null : description.trim(),
      price: Number(price),
      calories: calories === '' ? null : Number(calories),
      inStock,
      imageUrl: imageUrl.trim() === '' ? null : imageUrl.trim(),
    };

    setSaving(true);
    try {
      if (editing) {
        await updateItem(itemId, item);
        navigate(`/menu/${itemId}`);
      } else {
        const created = await createItem(item);
        navigate(`/menu/${created.itemId}`);
      }
    } catch (err) {
      const data = err.response && err.response.data;
      if (data && Array.isArray(data.errors)) {
        // Show the validation errors returned by the API (status 400).
        setErrors(data.errors);
      } else if (data && data.message) {
        setErrors([data.message]);
      } else {
        setErrors(['Could not save the item. Check that the API is running.']);
      }
      setSaving(false);
    }
  };

  if (loading) return <p>Loading form...</p>;

  if (loadError) {
    return (
      <div>
        <div className="alert alert-danger" role="alert">
          {loadError}
        </div>
        <Link to="/menu">Back to the menu</Link>
      </div>
    );
  }

  const cancelPath = editing ? `/menu/${itemId}` : '/menu';

  return (
    <section>
      <h1>{editing ? 'Edit Menu Item' : 'Add Menu Item'}</h1>

      {errors.length > 0 && (
        <div className="alert alert-danger" role="alert">
          <ul className="mb-0">
            {errors.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate style={{ maxWidth: '600px' }}>
        <div className="mb-3">
          <label htmlFor="categoryId" className="form-label">
            Category
          </label>
          <select
            id="categoryId"
            className="form-select"
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
          >
            <option value="">Choose a category</option>
            {categories.map((category) => (
              <option key={category.categoryId} value={category.categoryId}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input
            id="name"
            type="text"
            className="form-control"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="description" className="form-label">
            Description
          </label>
          <textarea
            id="description"
            className="form-control"
            rows="3"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="price" className="form-label">
              Price
            </label>
            <input
              id="price"
              type="number"
              step="0.01"
              min="0"
              className="form-control"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
            />
          </div>
          <div className="col-md-6 mb-3">
            <label htmlFor="calories" className="form-label">
              Calories
            </label>
            <input
              id="calories"
              type="number"
              min="0"
              className="form-control"
              value={calories}
              onChange={(event) => setCalories(event.target.value)}
            />
          </div>
        </div>

        <div className="mb-3">
          <label htmlFor="imageUrl" className="form-label">
            Image URL
          </label>
          <input
            id="imageUrl"
            type="text"
            className="form-control"
            value={imageUrl}
            onChange={(event) => setImageUrl(event.target.value)}
          />
        </div>

        <div className="form-check mb-3">
          <input
            id="inStock"
            type="checkbox"
            className="form-check-input"
            checked={inStock}
            onChange={(event) => setInStock(event.target.checked)}
          />
          <label htmlFor="inStock" className="form-check-label">
            In stock
          </label>
        </div>

        <button type="submit" className="btn btn-primary me-2" disabled={saving}>
          {saving ? 'Saving...' : 'Save'}
        </button>
        <Link className="btn btn-outline-secondary" to={cancelPath}>
          Cancel
        </Link>
      </form>
    </section>
  );
};

export default ItemForm;
