import React from 'react';
import { MapPin, Users, Award, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { number: '10+', label: 'Years of Experience' },
    { number: '5000+', label: 'Happy Customers' },
    { number: '1000+', label: 'Fashion Products' },
    { number: '100%', label: 'Satisfaction' }
  ];

  const values = [
    {
      icon: Award,
      title: 'Quality First',
      description: 'We ensure every product meets our high quality standards'
    },
    {
      icon: Heart,
      title: 'Customer Care',
      description: 'Your satisfaction and happiness is our top priority'
    },
    {
      icon: Users,
      title: 'Family Business',
      description: 'A trusted name serving the community with dedication'
    },
    {
      icon: MapPin,
      title: 'Local Expertise',
      description: 'Understanding local fashion preferences and trends'
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="page-hero-content">
          <h1 className="page-title">About Us</h1>
          <p className="page-subtitle">Your Fashion Partner in Malegaon</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="about-story">
        <div className="container">
          <div className="story-grid">
            <div className="story-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1532453288672-3a27e9be9efd"
                alt="Our Store"
                className="story-image"
              />
            </div>
            <div className="story-content">
              <h2 className="story-title">Our Story</h2>
              <p className="story-text">
                Shree Paras Fashion World is a trusted fashion destination in Malegaon, offering stylish and affordable clothing for men, women, and kids. We have been serving our community with dedication and passion for fashion.
              </p>
              <p className="story-text">
                Our focus has always been on providing quality products, latest trends, and exceptional customer satisfaction. We believe that everyone deserves to look and feel their best, and we make that possible with our carefully curated collection at prices that don't break the bank.
              </p>
              <p className="story-text">
                From traditional ethnic wear to modern casual styles, we have something for every occasion and every member of your family. Visit us today and experience the difference of shopping at a store that truly cares about you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <h3 className="stat-number">{stat.number}</h3>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Values</h2>
            <p className="section-subtitle">What makes us different</p>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">
                  <value.icon size={40} />
                </div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-content">
            <h2 className="mission-title">Our Mission</h2>
            <p className="mission-text">
              To be the most trusted and loved fashion destination in Malegaon and Nashik region, 
              offering quality clothing at affordable prices while providing an exceptional shopping 
              experience that keeps our customers coming back.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
