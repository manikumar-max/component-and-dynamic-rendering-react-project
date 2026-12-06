import React, { Component } from 'react';
import './Banner.css';

class Banner extends Component {
  render() {
    return (
      <section className="hero-section">
        <div className="hero-content">
          <p className="top-tag">FRESH & HOT EVERY DAY</p>
          <h1>Craving something tasty? Order in minutes!</h1>
          <p className="hero-subtext">
            Handcrafted meals made with fresh local ingredients, brought straight to your doorstep.
          </p>

          <div className="food-search">
            <input type="text" placeholder="Type a dish name like Pasta or Tacos..." />
            <button>Find Food</button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://plus.unsplash.com/premium_photo-1664475361087-e2bea16ee3bc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="Grilled Platter"
          />
        </div>
      </section>
    );
  }
}

export default Banner;
