import React from "react";
import "./MapPopup.css";

const MapPopup = ({ isOpen, onClose, location }) => {
  if (!isOpen) return null;

  const getMapUrl = (location) => {
    const locationMap = {
      "Luxor": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d23095!2d32.6396!3d25.6872!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x144916a8b8b8b8b8%3A0x8b8b8b8b8b8b8b8!2sLuxor%2C+Egypt!5e0!3m2!1sen!2sus!4v1234567890",
      "Giza": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d23095!2d31.1342!3d29.9792!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14584f8b8b8b8b8%3A0x8b8b8b8b8b8b8b8!2sGiza%2C+Egypt!5e0!3m2!1sen!2sus!4v1234567890",
      "Nile": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d23095!2d31.2333!3d30.0333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14584f8b8b8b8b8%3A0x8b8b8b8b8b8b8b8!2sNile+River%2C+Egypt!5e0!3m2!1sen!2sus!4v1234567890",
      "Cairo": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d23095!2d31.2357!3d30.0444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14584f8b8b8b8b8%3A0x8b8b8b8b8b8b8b8!2sCairo%2C+Egypt!5e0!3m2!1sen!2sus!4v1234567890"
    };
    return locationMap[location] || locationMap["Cairo"];
  };

  return (
    <div className="map-popup-overlay" onClick={onClose}>
      <div className="map-popup-content" onClick={(e) => e.stopPropagation()}>
        <div className="map-popup-body">
          <iframe
            src={getMapUrl(location)}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`Map of ${location}`}
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default MapPopup;
