import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const products = [
    // Women's Wear
    {
      id: 1,
      title: 'Designer Saree Collection',
      price: '1,499',
      category: 'women',
      image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb'
    },
    {
      id: 2,
      title: 'Premium Silk Saree',
      price: '2,499',
      category: 'women',
      image: 'https://images.unsplash.com/photo-1679006831648-7c9ea12e5807'
    },
    {
      id: 3,
      title: 'Elegant Kurti Set',
      price: '799',
      category: 'women',
      image: 'https://images.pexels.com/photos/36226633/pexels-photo-36226633.jpeg'
    },
    {
      id: 4,
      title: 'Designer Kurti',
      price: '1,299',
      category: 'women',
      image: 'https://images.unsplash.com/photo-1679006831648-7c9ea12e5807'
    },
    // Men's Wear
    {
      id: 5,
      title: 'Formal Shirt - Black',
      price: '599',
      category: 'men',
      image: 'https://images.unsplash.com/photo-1619472164610-9635b442ac5e'
    },
    {
      id: 6,
      title: 'Premium Suit',
      price: '2,999',
      category: 'men',
      image: 'https://images.pexels.com/photos/10580183/pexels-photo-10580183.jpeg'
    },
    {
      id: 7,
      title: 'Casual Shirt Collection',
      price: '499',
      category: 'men',
      image: 'https://images.unsplash.com/photo-1609709295948-17d77cb2a69b'
    },
    {
      id: 8,
      title: 'Designer Jeans',
      price: '1,299',
      category: 'men',
      image: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd'
    },
    // Kids Wear
    {
      id: 9,
      title: 'Kids Fashion Jacket',
      price: '699',
      category: 'kids',
      image: 'https://images.pexels.com/photos/6261908/pexels-photo-6261908.jpeg'
    },
    {
      id: 10,
      title: 'Kids Party Wear',
      price: '899',
      category: 'kids',
      image: 'https://images.pexels.com/photos/6261908/pexels-photo-6261908.jpeg'
    },
    {
      id: 11,
      title: 'Kids Casual Dress',
      price: '499',
      category: 'kids',
      image: 'https://images.pexels.com/photos/6261908/pexels-photo-6261908.jpeg'
    },
    {
      id: 12,
      title: 'Kids Ethnic Wear',
      price: '799',
      category: 'kids',
      image: 'https://images.pexels.com/photos/6261908/pexels-photo-6261908.jpeg'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'women', name: "Women's Wear" },
    { id: 'men', name: "Men's Wear" },
    { id: 'kids', name: "Kids Wear" }
  ];

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  return (
    <div className="products-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="page-hero-content">
          <h1 className="page-title">Our Products</h1>
          <p className="page-subtitle">Explore our exclusive fashion collection</p>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-content">
        <div className="container">
          {/* Category Filter */}
          <div className="category-filter">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`filter-btn ${activeCategory === category.id ? 'filter-btn-active' : ''}`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                title={product.title}
                price={product.price}
                category={
                  product.category === 'women' ? "Women's Wear" :
                  product.category === 'men' ? "Men's Wear" :
                  "Kids Wear"
                }
                image={product.image}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="no-products">
              <p>No products found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Price Info */}
      <section className="price-info-section">
        <div className="container">
          <div className="price-info-content">
            <h2 className="price-info-title">Price Ranges</h2>
            <div className="price-ranges">
              <div className="price-range-card">
                <h3>Women's Collection</h3>
                <p>Sarees: ₹1,200 - ₹3,000</p>
                <p>Kurtis: ₹500 - ₹1,500</p>
              </div>
              <div className="price-range-card">
                <h3>Men's Collection</h3>
                <p>Shirts: ₹400 - ₹1,200</p>
                <p>Jeans: ₹800 - ₹2,000</p>
              </div>
              <div className="price-range-card">
                <h3>Kids Collection</h3>
                <p>Dresses: ₹300 - ₹1,000</p>
                <p>All Styles Available</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
