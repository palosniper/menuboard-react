import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const linkClass = ({ isActive }) => 'nav-link' + (isActive ? ' active' : '');

const NavBar = () => {
  const [showAbout, setShowAbout] = useState(false);

  return (
    <>
      <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
        <span className="navbar-brand">MenuBoard</span>
        <div className="navbar-nav">
          <NavLink className={linkClass} to="/" end>
            Home
          </NavLink>
          <NavLink className={linkClass} to="/menu" end>
            Menu
          </NavLink>
          <NavLink className={linkClass} to="/menu/new">
            Add Item
          </NavLink>
          <button
            type="button"
            className="btn btn-link nav-link"
            onClick={() => setShowAbout(true)}
          >
            About
          </button>
        </div>
      </nav>

      {showAbout && (
        <>
          <div className="modal d-block" tabIndex="-1" role="dialog">
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">About MenuBoard</h5>
                </div>
                <div className="modal-body">
                  <p>MenuBoard helps a coffee shop manage its menu.</p>
                  <p className="mb-0">Version 1.0.0 (React front end)</p>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowAbout(false)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop show"></div>
        </>
      )}
    </>
  );
};

export default NavBar;
