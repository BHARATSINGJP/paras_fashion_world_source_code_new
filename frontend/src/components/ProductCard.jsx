import React from 'react';
import { ShoppingBag } from 'lucide-react';

const ProductCard = ({ image, title, price, category }) => {
  const handleWhatsAppInquiry = () => {
    const phoneNumber = '919146264484';
    const message = encodeURIComponent(`Hi! I'm interested in ${title} (${category}) - ₹${price}`);
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img src={image} alt={title} className="product-image" />
        <div className="product-overlay">
          <button onClick={handleWhatsAppInquiry} className="product-btn">
            <ShoppingBag size={20} />
            Inquire on WhatsApp
          </button>
        </div>
      </div>
      <div className="product-info">
        <span className="product-category">{category}</span>
        <h3 className="product-title">{title}</h3>
        <p className="product-price">₹{price}</p>
      </div>
    </div>
  );
};

export default ProductCard;
