import React, { useState } from "react";
import "./content.css";
import MapPopup from "./MapPopup";
import WelcomeCard from "./WelcomeCard";
import firstImage from "../../assets/images/secound.jpg";
import secondImage from "../../assets/images/third.jpg";
import thirdImage from "../../assets/images/fourth.jpg";
import fourthImage from "../../assets/images/wallpaperflare.com_wallpaper (2).jpg";
import locationimg from "../../assets/images/flag.png";
import ManagementBar from "../searchBar/ManagementBar";

const Content = () => {
  const [expandedCards, setExpandedCards] = useState({});
  const [mapPopup, setMapPopup] = useState({ isOpen: false, location: "" });

  const toggleCard = (cardId) => {
    setExpandedCards((prev) => ({
      ...prev,
      [cardId]: !prev[cardId],
    }));
  };

  const openMapPopup = (location) => {
    setMapPopup({ isOpen: true, location });
  };

  const closeMapPopup = () => {
    setMapPopup({ isOpen: false, location: "" });
  };

  const cardData = [
    {
      id: 1,
      image: firstImage,
      title: "Ancient Temples",
      shortDescription:
        "Discover the magnificent temples of ancient Egypt, where pharaohs worshipped and history comes alive. These architectural marvels stand as testaments to the incredible engineering skills.. ",
      fullDescription:
        "Discover the magnificent temples of ancient Egypt, where pharaohs worshipped and history comes alive. These architectural marvels stand as testaments to the incredible engineering skills and spiritual devotion of the ancient Egyptians. From the grand temples of Luxor and Karnak to the mysterious Abu Simbel, each structure tells a story of divine worship, royal power, and artistic excellence that has captivated visitors for millennia.",
      tag: "Historical",
      location: "Luxor",
    },
    {
      id: 2,
      image: secondImage,
      title: "The Great Pyramids",
      shortDescription:
        "Marvel at the engineering wonders of the pyramids, standing tall for thousands of years. The Great Pyramid of Giza, one of the Seven Wonders of the Ancient World...",
      fullDescription:
        "Marvel at the engineering wonders of the pyramids, standing tall for thousands of years. The Great Pyramid of Giza, one of the Seven Wonders of the Ancient World, continues to amaze with its precise construction and mathematical perfection. Built as tombs for the pharaohs, these monumental structures represent the pinnacle of ancient Egyptian architecture and the eternal quest for immortality that drove the civilization's greatest achievements.",
      tag: "Wonders",
      location: "Giza",
    },
    {
      id: 3,
      image: thirdImage,
      title: "Nile River Journey",
      shortDescription:
        "Cruise along the life-giving Nile River, the heart of ancient Egyptian civilization. This majestic river, the longest in the world, has been the lifeblood of Egypt for over 5,000 years...",
      fullDescription:
        "Cruise along the life-giving Nile River, the heart of ancient Egyptian civilization. This majestic river, the longest in the world, has been the lifeblood of Egypt for over 5,000 years. Its annual flooding created the fertile soil that sustained the ancient kingdom, while its waters provided transportation, food, and spiritual significance. Today, a Nile cruise offers a unique perspective on both ancient monuments and modern Egyptian life.",
      tag: "Nature",
      location: "Nile",
    },
    {
      id: 4,
      image: fourthImage,
      title: "Modern Egypt",
      shortDescription:
        "Experience the vibrant culture and modern life of contemporary Egypt. Beyond the ancient wonders, modern Egypt offers bustling cities, rich cultural traditions...",
      fullDescription:
        "Experience the vibrant culture and modern life of contemporary Egypt. Beyond the ancient wonders, modern Egypt offers bustling cities, rich cultural traditions, and warm hospitality. From the vibrant streets of Cairo to the peaceful oases of the Western Desert, contemporary Egypt seamlessly blends its glorious past with a dynamic present, creating a unique destination where history and modernity coexist harmoniously.",
      tag: "Culture",
      location: "Cairo",
    },
  ];

  return (
    <>
      <WelcomeCard />

      {/* <div className="hrLike"></div> */}

      <div className="ContentContainer">
        <ManagementBar />
        <div className="cards-grid">
          {cardData.map((card) => (
            <div key={card.id} className="card">
              <div className="card-image">
                <img src={card.image} alt={card.title} />
              </div>
              <div className="card-content">
                <h3 className="card-title">{card.title}</h3>
                <div className="card-description-container">
                  <p
                    className={`card-description ${
                      expandedCards[card.id] ? "expanded" : ""
                    }`}
                  >
                    {expandedCards[card.id]
                      ? card.fullDescription
                      : card.shortDescription}
                  </p>
                </div>
                <div className="card-footer">
                  <div className="card-footer-left">
                    <span className="card-tag">{card.tag}</span>
                    <button
                      className="read-more-btn"
                      onClick={() => toggleCard(card.id)}
                    >
                      {expandedCards[card.id] ? "Read Less -" : "Read More +"}
                    </button>
                  </div>
                  <div
                    className="card-location"
                    onClick={() => openMapPopup(card.location)}
                    style={{ cursor: "pointer" }}
                  >
                    <span className="location-text">{card.location}</span>
                    <svg
                      className="location-icon"
                      viewBox="0 0 24 24"
                      fill="red"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    <span className="map-icon-icon">🗺️</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <MapPopup
          isOpen={mapPopup.isOpen}
          onClose={closeMapPopup}
          location={mapPopup.location}
        />
      </div>
    </>
  );
};

export default Content;
