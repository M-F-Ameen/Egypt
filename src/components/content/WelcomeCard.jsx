import React, { useState, useEffect } from "react";
import "./WelcomeCard.css";
import firstImage from "../../assets/images/main.jpg";
import secondImage from "../../assets/images/secound.jpg";
import thirdImage from "../../assets/images/third.jpg";
import fourthImage from "../../assets/images/fourth.jpg";

const WelcomeCard = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const images = [
    { src: firstImage, alt: "Ancient Egyptian Temple" },
    { src: secondImage, alt: "The Great Pyramids" },
    { src: thirdImage, alt: "Nile River Journey" },
    { src: fourthImage, alt: "Modern Egypt" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        setIsVisible(true);
      }, 500);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <>
      <div className="welcome-card-container">
        <div className="welcome-card">
          <div className="welcome-image-container">
            <img
              src={images[currentImageIndex].src}
              alt={images[currentImageIndex].alt}
              className={`welcome-image ${isVisible ? "visible" : "hidden"}`}
            />
            <div className="welcome-image-overlay"></div>
          </div>

          <div className="welcome-content">
            <div className="welcome-header">
              <h1 className="welcome-title">
                <span className="title-line">Discover </span>
                <span className="title-line"> Ancient Egypt</span>
              </h1>
              <div className="welcome-subtitle">
                Your Digital Travel Companion Through Time
              </div>
            </div>

            <div className="welcome-description">
              <p className="welcome-text">
                Embark on an extraordinary journey through the land of pharaohs,
                where ancient wonders meet modern marvels. Our Egypt Travel
                Journal is your personal guide to discovering the most
                breathtaking destinations, from the majestic pyramids of Giza to
                the mystical temples of Luxor.
              </p>

              <p className="welcome-text-secondary">
                Click on any destination card below to explore detailed
                information, view interactive maps, and uncover the fascinating
                stories behind each location. Let us guide you through the
                timeless beauty of Egypt's most remarkable places.
              </p>
            </div>

            <div className="welcome-cta">
              <div className="scroll-indicator">
                <span>Explore Destinations Below</span>
                <div className="scroll-arrow">↓</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="features-card-container">
        <div className="features-card">
          <div className="welcome-features">
            <div className="feature-item">
              <div className="feature-icon">🗺️</div>
              <span>Interactive Maps & Locations</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📖</div>
              <span>Rich Historical Information</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🏛️</div>
              <span>Ancient Wonders Guide</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🌅</div>
              <span>Modern Egyptian Culture</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WelcomeCard;
