import React, { Component } from 'react';
import './Footer.css';

class Footer extends Component {
  render() {
    return (
      <div className="bottom-container">
     
        <div className="deal-card">
          <div className="deal-info">
            <p className="deal-badge">WEEKEND SPECIAL</p>
            <h2>Fresh flavors at half the price!</h2>
            <p className="deal-desc">Get flat 30% OFF when you order above ₹399.</p>
            <span className="coupon-box">Promo: SPICE30</span>
          </div>

          <div className="offer-circle">
            <h3>30%</h3>
            <span>SAVE</span>
          </div>
        </div>

      
        <footer className="site-footer">
          <div className="footer-block">
            <div className="footer-brand">
              Spice<span>Route.</span>
            </div>
            <p>Serving hot, homemade-style meals across your city.</p>
          </div>

          <div className="footer-block">
            <h4>Quick Links</h4>
            <p>Home · Dishes · Deals</p>
          </div>

          <div className="footer-block">
            <h4>Reach Us</h4>
            <p>support@spiceroute.in</p>
            <p>+91 91234 56789</p>
          </div>
        </footer>
      </div>
    );
  }
}

export default Footer;
