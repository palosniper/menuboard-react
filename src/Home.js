import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <section>
      <h1>MenuBoard</h1>
      <p className="lead">
        Manage the menu for your coffee shop. View items, add new drinks and
        food, update prices, and remove items that are no longer sold.
      </p>
      <Link className="btn btn-primary me-2" to="/menu">
        View Menu
      </Link>
      <Link className="btn btn-outline-primary" to="/menu/new">
        Add Menu Item
      </Link>
    </section>
  );
};

export default Home;
