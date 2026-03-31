import React, { useState } from 'react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb',
      title: 'Designer Saree Collection',
      category: 'Women'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1679006831648-7c9ea12e5807',
      title: 'Premium Ethnic Wear',
      category: 'Women'
    },
    {
      id: 3,
      url: 'https://images.pexels.com/photos/36226633/pexels-photo-36226633.jpeg',
      title: 'Elegant Kurti Collection',
      category: 'Women'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1619472164610-9635b442ac5e',
      title: 'Formal Wear',
      category: 'Men'
    },
    {
      id: 5,
      url: 'https://images.pexels.com/photos/10580183/pexels-photo-10580183.jpeg',
      title: 'Premium Suits',
      category: 'Men'
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd',
      title: 'Colorful Collection',
      category: 'Store'
    },
    {
      id: 7,
      url: 'https://images.unsplash.com/photo-1772570824145-e996a55204fb',
      title: 'Store Display',
      category: 'Store'
    },
    {
      id: 8,
      url: 'https://images.pexels.com/photos/32549954/pexels-photo-32549954.jpeg',
      title: 'Modern Store Interior',
      category: 'Store'
    },
    {
      id: 9,
      url: 'https://images.unsplash.com/photo-1609709295948-17d77cb2a69b',
      title: 'Premium Shirts',
      category: 'Men'
    },
    {
      id: 10,
      url: 'https://images.pexels.com/photos/6261908/pexels-photo-6261908.jpeg',
      title: 'Kids Fashion',
      category: 'Kids'
    },
    {
      id: 11,
      url: 'https://images.unsplash.com/photo-1546213290-e1b492ab3eee',
      title: 'Fashion Store',
      category: 'Store'
    },
    {
      id: 12,
      url: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb',
      title: 'Latest Collection',
      category: 'Women'
    }
  ];

  return (
    <div className="gallery-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="page-hero-content">
          <h1 className="page-title">Our Gallery</h1>
          <p className="page-subtitle">Explore our stunning fashion collection</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="gallery-content">
        <div className="container">
          <div className="gallery-grid">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className="gallery-item"
                onClick={() => setSelectedImage(image)}
              >
                <img src={image.url} alt={image.title} className="gallery-image" />
                <div className="gallery-overlay">
                  <div className="gallery-info">
                    <span className="gallery-category">{image.category}</span>
                    <h3 className="gallery-title">{image.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="lightbox" onClick={() => setSelectedImage(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setSelectedImage(null)}>
              ×
            </button>
            <img src={selectedImage.url} alt={selectedImage.title} className="lightbox-image" />
            <div className="lightbox-info">
              <span className="lightbox-category">{selectedImage.category}</span>
              <h3 className="lightbox-title">{selectedImage.title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
