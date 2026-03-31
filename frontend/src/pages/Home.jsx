import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone, Sparkles, Users, BadgeCheck, Heart } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const handleWhatsAppClick = () => {
    const phoneNumber = '919876543210';
    const message = encodeURIComponent('Hello! I am interested in your fashion collection.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  const featuredProducts = [
    {
      id: 1,
      title: 'Designer Saree',
      price: '1,499',
      category: "Women's Wear",
      image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb'
    },
    {
      id: 2,
      title: 'Premium Kurti Set',
      price: '799',
      category: "Women's Wear",
      image: 'https://images.unsplash.com/photo-1679006831648-7c9ea12e5807'
    },
    {
      id: 3,
      title: 'Formal Shirt',
      price: '599',
      category: "Men's Wear",
      image: 'https://images.unsplash.com/photo-1619472164610-9635b442ac5e'
    },
    {
      id: 4,
      title: 'Kids Fashion Wear',
      price: '499',
      category: "Kids Wear",
      image: 'https://images.pexels.com/photos/6261908/pexels-photo-6261908.jpeg'
    }
  ];

  const categories = [
    { name: "Men's Wear", image: 'https://images.pexels.com/photos/10580183/pexels-photo-10580183.jpeg', link: '/products' },
    { name: "Women's Wear", image: 'https://images.pexels.com/photos/36226633/pexels-photo-36226633.jpeg', link: '/products' },
    { name: "Kids Wear", image: 'https://images.pexels.com/photos/6261908/pexels-photo-6261908.jpeg', link: '/products' }
  ];

  const features = [
    { icon: Sparkles, title: 'Latest Fashion Collection', desc: 'Stay updated with trending styles' },
    { icon: BadgeCheck, title: 'Affordable Prices', desc: 'Quality fashion within your budget' },
    { icon: Users, title: 'Trusted Local Shop', desc: 'Serving Malegaon with pride' },
    { icon: Heart, title: 'Friendly Service', desc: 'Customer satisfaction is our priority' }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1546213290-e1b492ab3eee"
            alt="Fashion Store"
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-title-main">Shree Paras Fashion World</span>
            <span className="hero-subtitle">Latest Fashion Trends in Malegaon</span>
          </h1>
          <p className="hero-description">
            Discover premium quality clothing for men, women & kids at unbeatable prices
          </p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary">
              Shop Now
            </Link>
            <button onClick={handleWhatsAppClick} className="btn btn-secondary">
              <MessageCircle size={20} />
              Contact on WhatsApp
            </button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">Explore our diverse collection</p>
          </div>
          <div className="categories-grid">
            {categories.map((category, index) => (
              <Link key={index} to={category.link} className="category-card">
                <div className="category-image-wrapper">
                  <img src={category.image} alt={category.name} className="category-image" />
                  <div className="category-overlay"></div>
                </div>
                <h3 className="category-name">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <p className="section-subtitle">Handpicked collection just for you</p>
          </div>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/products" className="btn btn-outline">View All Products</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose Us</h2>
            <p className="section-subtitle">Your satisfaction is our mission</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  <feature.icon size={32} />
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-desc">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Visit Our Store Today!</h2>
            <p className="cta-subtitle">Experience the best fashion collection in Malegaon, Nashik</p>
            <div className="cta-buttons">
              <a href="tel:+919876543210" className="btn btn-primary">
                <Phone size={20} />
                Call Now
              </a>
              <button onClick={handleWhatsAppClick} className="btn btn-secondary">
                <MessageCircle size={20} />
                WhatsApp Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
