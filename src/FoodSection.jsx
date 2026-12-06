import React from 'react';
import './FoodSection.css';

function FoodSection() {
  return (
    <div className="menu-wrapper">
      <div className="row-header">
        <div>
          <p className="green-label">QUICK PICKS</p>
          <h2>Explore by mood</h2>
        </div>
        <span className="side-text">Pick a category to start your meal.</span>
      </div>

      <div className="cat-row">
        <div className="cat-box">
          <span className="emoji-icon">🍝</span>
          <p>Pasta</p>
        </div>

        <div className="cat-box">
          <span className="emoji-icon">🌮</span>
          <p>Tacos</p>
        </div>

        <div className="cat-box">
          <span className="emoji-icon">🍣</span>
          <p>Sushi</p>
        </div>

        <div className="cat-box">
          <span className="emoji-icon">🥤</span>
          <p>Drinks</p>
        </div>
      </div>

   
      <div className="row-header" style={{ marginTop: '50px' }}>
        <div>
          <p className="green-label">TOP RATED</p>
          <h2>Chef's specials</h2>
        </div>
        <span className="side-text">Most ordered dishes this week.</span>
      </div>

    </div>
  );
}

export default FoodSection;

function FoodCards(props){
  return(

      <div>
        <div className="item-card">
          <img src = {props.image} />
          <div className="item-body">
            <div className="item-top">
              <h3>{props.title}</h3>
              <span className="item-cost">{props.price}</span>
            </div>
            <p className="item-details">{props.details}</p>
            <div className="item-bottom">
              <span>★ {props.rating}</span>
              <span>{props.time}</span>
            </div>
          </div>
        </div>

        
      </div>

  )
}

export {FoodCards}