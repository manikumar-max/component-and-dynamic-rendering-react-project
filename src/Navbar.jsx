import React from 'react';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="brand-name">
        Spice<span>Route.</span>
      </div>

      <ul className="menu-list">
        <li><a href="#home">Home</a></li>
        <li><a href="#dishes">Dishes</a></li>
        <li><a href="#deals">Deals</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <button className="signin-btn">Sign In</button>
    </nav>
  );
}

export default Navbar;
