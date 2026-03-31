import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';

const FloatingWhatsApp = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);

    const tooltipTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearTimeout(tooltipTimer);
    };
  }, []);

  const handleWhatsAppClick = () => {
    const phoneNumber = '919876543210';
    const message = encodeURIComponent('Hello! I am interested in your fashion collection.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  if (!isVisible) return null;

  return (
    <div className="floating-whatsapp">
      {showTooltip && (
        <div className="whatsapp-tooltip">
          <span>Need help? Chat with us!</span>
          <button onClick={() => setShowTooltip(false)} className="tooltip-close">
            <X size={14} />
          </button>
        </div>
      )}
      <button
        onClick={handleWhatsAppClick}
        className="whatsapp-button"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
      </button>
    </div>
  );
};

export default FloatingWhatsApp;
