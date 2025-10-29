import React from 'react';
import img1 from '../assets/images/Fruits1.webp';
import img2 from '../assets/images/Vegetables.webp';
import img3 from '../assets/images/Rice.webp';
import img4 from '../assets/images/lays.webp';
import img5 from '../assets/images/DairyChat.png';
import img6 from '../assets/images/detergent1.webp';
import { Link } from 'react-router-dom';

const Carousel = () => {
  const images = [
    { src: img1, alt: 'Fruits' },
    { src: img2, alt: 'Vegetables' },
    { src: img3, alt: 'Rice' },
    { src: img4, alt: 'Lays Chips' },
   { src: img5, alt: 'Dairy Products' },
    { src: img6, alt: 'Detergent' }
  ];

  return (
    <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-inner">
        {images.map((image, index) => (
          <div className={`carousel-item ${index === 0 ? 'active' : ''}`} key={index}>
            <img
              src={image.src}
              className="d-block w-100"
              alt={image.alt}
              style={{ height: '450px', objectFit: 'cover' }} // Slightly bigger images
            />
            <div className="carousel-caption d-none d-md-block position-absolute top-50 start-50 translate-middle text-center">
              <h5 style={{ color: '#ffffff', fontWeight: 'bold' }}>Welcome to FreshKart!</h5> {/* White Bold */}
              <p style={{ color: '#ffffff', fontWeight: 'bold' }}>Get up to 30% OFF on select items! Don't miss out!</p> {/* White Bold */}
              <Link to="/products" className="btn btn-light">Shop Now</Link>
            </div>
          </div>
        ))}
      </div>

      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default Carousel;
