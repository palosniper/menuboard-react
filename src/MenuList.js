import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ItemImage from './ItemImage';
import {
  getCategories,
  getItems,
  getItemsByCategory,
} from './menuService';

const MenuList = () => {
  const location = useLocation();
  const message = location.state && location.state.message;

  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadCategories = async () => {
      try {
        setCategories(await getCategories());
      } catch {
        setError('Could not load categories. Check that the API is running.');
      }
    };
    loadCategories();
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadItems = async () => {
      setLoading(true);
      setError('');
      try {
        let result;
        if (categoryId) {
          // Search filters within the chosen category.
          result = await getItemsByCategory(categoryId);
          if (searchTerm) {
            result = result.filter((item) =>
              item.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
          }
        } else {
          result = await getItems(searchTerm);
        }
        if (!cancelled) setItems(result);
      } catch {
        if (!cancelled) {
          setError('Could not load the menu. Check that the API is running.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadItems();
    return () => {
      cancelled = true;
    };
  }, [searchTerm, categoryId]);

  const handleSearch = (event) => {
    event.preventDefault();
    setSearchTerm(searchText.trim());
  };

  const handleClear = () => {
    setSearchText('');
    setSearchTerm('');
    setCategoryId('');
  };

  return (
    <section>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="mb-0">Menu</h1>
        <Link className="btn btn-primary" to="/menu/new">
          + Add Item
        </Link>
      </div>

      {message && (
        <div className="alert alert-success" role="status">
          {message}
        </div>
      )}

      <form className="row g-2 mb-4" onSubmit={handleSearch}>
        <div className="col-md-5">
          <input
            type="text"
            className="form-control"
            placeholder="Search by name"
            aria-label="Search by name"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            aria-label="Filter by category"
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.categoryId} value={category.categoryId}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-3">
          <button type="submit" className="btn btn-primary me-2">
            Search
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={handleClear}
          >
            Clear
          </button>
        </div>
      </form>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      {loading && <p>Loading menu...</p>}
      {!loading && !error && items.length === 0 && (
        <p>No menu items found.</p>
      )}

      <div className="row g-3">
        {items.map((item) => (
          <div className="col-md-4 col-lg-3" key={item.itemId}>
            <div className="card h-100">
              <ItemImage imageUrl={item.imageUrl} name={item.name} />
              <div className="card-body">
                <h5 className="card-title">{item.name}</h5>
                <p className="card-text mb-1">
                  ${Number(item.price).toFixed(2)}
                </p>
                <span
                  className={
                    'badge ' + (item.inStock ? 'bg-success' : 'bg-secondary')
                  }
                >
                  {item.inStock ? 'In stock' : 'Sold out'}
                </span>
              </div>
              <div className="card-footer">
                <Link
                  className="btn btn-sm btn-outline-primary"
                  to={`/menu/${item.itemId}`}
                >
                  View
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MenuList;
