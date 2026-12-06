import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import DeleteDialog from './DeleteDialog';
import ItemImage from './ItemImage';
import { deleteItem, getCategories, getItem } from './menuService';

const ItemDetail = () => {
  const { itemId } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [categoryName, setCategoryName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showDelete, setShowDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const loaded = await getItem(itemId);
        const categories = await getCategories();
        if (cancelled) return;
        setItem(loaded);
        const match = categories.find(
          (category) => category.categoryId === loaded.categoryId
        );
        setCategoryName(match ? match.name : '');
      } catch (err) {
        if (cancelled) return;
        if (err.response && err.response.status === 404) {
          setError('That menu item was not found.');
        } else {
          setError('Could not load the item. Check that the API is running.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [itemId]);

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError('');
    try {
      await deleteItem(itemId);
      navigate('/menu', {
        state: { message: `${item.name} was deleted from the menu.` },
      });
    } catch {
      setDeleteError('Could not delete the item. Try again.');
      setDeleting(false);
    }
  };

  if (loading) return <p>Loading item...</p>;

  if (error) {
    return (
      <div>
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
        <Link to="/menu">Back to the menu</Link>
      </div>
    );
  }

  return (
    <section>
      <div className="row g-4">
        <div className="col-md-4">
          <ItemImage imageUrl={item.imageUrl} name={item.name} small />
        </div>
        <div className="col-md-8">
          <h1>{item.name}</h1>
          <p>{item.description || 'No description.'}</p>
          <dl className="row">
            <dt className="col-sm-3">Category</dt>
            <dd className="col-sm-9">{categoryName || item.categoryId}</dd>
            <dt className="col-sm-3">Price</dt>
            <dd className="col-sm-9">${Number(item.price).toFixed(2)}</dd>
            <dt className="col-sm-3">Calories</dt>
            <dd className="col-sm-9">
              {item.calories === null || item.calories === undefined
                ? 'Not listed'
                : item.calories}
            </dd>
            <dt className="col-sm-3">Stock</dt>
            <dd className="col-sm-9">
              {item.inStock ? 'In stock' : 'Sold out'}
            </dd>
            <dt className="col-sm-3">Added</dt>
            <dd className="col-sm-9">
              {item.createdAt
                ? new Date(item.createdAt).toLocaleDateString()
                : ''}
            </dd>
          </dl>
          <Link
            className="btn btn-primary me-2"
            to={`/menu/${item.itemId}/edit`}
          >
            Edit
          </Link>
          <button
            type="button"
            className="btn btn-danger me-2"
            onClick={() => setShowDelete(true)}
          >
            Delete
          </button>
          <Link className="btn btn-outline-secondary" to="/menu">
            Back to menu
          </Link>
        </div>
      </div>

      {showDelete && (
        <DeleteDialog
          itemName={item.name}
          deleting={deleting}
          error={deleteError}
          onConfirm={handleDelete}
          onCancel={() => setShowDelete(false)}
        />
      )}
    </section>
  );
};

export default ItemDetail;
