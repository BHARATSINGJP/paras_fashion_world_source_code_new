import React, { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Frontend only - show success message
    setFormSubmitted(true);
    
    // Also send via WhatsApp
    const phoneNumber = '919876543210';
    const message = encodeURIComponent(
      `New Contact Form Submission:\n\nName: ${formData.name}\nPhone: ${formData.phone}\nMessage: ${formData.message}`
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
    
    // Reset form
    setTimeout(() => {
      setFormData({ name: '', phone: '', message: '' });
      setFormSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      detail: '+91 9876543210',
      link: 'tel:+919876543210'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      detail: 'Chat with us',
      link: 'https://wa.me/919876543210'
    },
    {
      icon: Mail,
      title: 'Email',
      detail: 'info@shreeparasfashion.com',
      link: 'mailto:info@shreeparasfashion.com'
    },
    {
      icon: MapPin,
      title: 'Location',
      detail: 'Malegaon, Nashik, Maharashtra',
      link: '#map'
    }
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="page-hero-content">
          <h1 className="page-title">Contact Us</h1>
          <p className="page-subtitle">We'd love to hear from you</p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="contact-info-section">
        <div className="container">
          <div className="contact-info-grid">
            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.link}
                className="contact-info-card"
                target={info.link.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer"
              >
                <div className="contact-info-icon">
                  <info.icon size={28} />
                </div>
                <h3 className="contact-info-title">{info.title}</h3>
                <p className="contact-info-detail">{info.detail}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="contact-form-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <h2 className="contact-form-title">Send Us a Message</h2>
              <p className="contact-form-subtitle">Fill out the form and we'll get back to you soon</p>
              
              {formSubmitted && (
                <div className="form-success">
                  Thank you! Your message has been sent successfully.
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="form-textarea"
                    placeholder="Tell us how we can help you"
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-full">
                  Send Message
                </button>
              </form>
            </div>

            {/* Business Hours & Additional Info */}
            <div className="contact-additional-info">
              <div className="info-card">
                <div className="info-card-icon">
                  <Clock size={32} />
                </div>
                <h3 className="info-card-title">Business Hours</h3>
                <ul className="info-list">
                  <li>Monday - Saturday: 10:00 AM - 9:00 PM</li>
                  <li>Sunday: 10:00 AM - 8:00 PM</li>
                </ul>
              </div>

              <div className="info-card">
                <div className="info-card-icon">
                  <MapPin size={32} />
                </div>
                <h3 className="info-card-title">Visit Our Store</h3>
                <p className="info-text">
                  Shree Paras Fashion World<br />
                  Malegaon, Nashik<br />
                  Maharashtra, India
                </p>
              </div>

              <div className="quick-contact">
                <h3 className="quick-contact-title">Quick Contact</h3>
                <a href="tel:+919876543210" className="btn btn-outline btn-full">
                  <Phone size={20} />
                  Call Now
                </a>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-full"
                >
                  <MessageCircle size={20} />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="map-section" id="map">
        <div className="container-full">
          <div className="map-wrapper">
            <iframe
              title="Shree Paras Fashion World Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59668.15917481487!2d74.49617482167968!3d20.557392299999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdded0000000001%3A0x7b8f1c37b9c84d8f!2sMalegaon%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
