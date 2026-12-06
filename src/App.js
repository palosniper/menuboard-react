import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import NavBar from './NavBar';
import Home from './Home';
import MenuList from './MenuList';
import ItemDetail from './ItemDetail';
import ItemForm from './ItemForm';

const App = () => {
  return (
    <BrowserRouter>
      <NavBar />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<MenuList />} />
          <Route path="/menu/new" element={<ItemForm />} />
          <Route path="/menu/:itemId" element={<ItemDetail />} />
          <Route path="/menu/:itemId/edit" element={<ItemForm />} />
          <Route
            path="*"
            element={<p>That page was not found. Use the menu above.</p>}
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
};

export default App;
