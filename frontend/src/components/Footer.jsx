import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3 className="footer-title">Shree Paras Fashion World</h3>
            <p className="footer-description">
              Your trusted fashion destination in Malegaon offering stylish and affordable clothing for the entire family.
            </p>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Categories</h4>
            <ul className="footer-links">
              <li><Link to="/products">Men's Wear</Link></li>
              <li><Link to="/products">Women's Wear</Link></li>
              <li><Link to="/products">Kids Wear</Link></li>
              <li><Link to="/products">Ethnic Collection</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Contact Info</h4>
            <ul className="footer-contact">
              <li>
                <MapPin size={18} />
                <span>Malegaon, Nashik, Maharashtra, India</span>
              </li>
              <li>
                <Phone size={18} />
                <span>+91 9876543210</span>
              </li>
              <li>
                <Mail size={18} />
                <span>info@shreeparasfashion.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Shree Paras Fashion World. All rights reserved.</p>
          <p>Malegaon, Nashik | Latest Fashion Trends</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
