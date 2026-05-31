import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-content">
          <h2 className="glow-text">Laulaak</h2>
          <p>Spreading the light of Sufi wisdom and spiritual enlightenment.</p>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Laulaak. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
