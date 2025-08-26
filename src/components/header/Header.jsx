import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";
import logo from "../../assets/images/logo-image.png";
import insect from "../../assets/images/beetle.png";
import flag from "../../assets/images/flag.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show header when scrolling to top (within 50px of top)
      if (currentScrollY <= 50) {
        setIsVisible(true);
      } else {
        // Hide header when scrolling down, show when scrolling up
        setIsVisible(currentScrollY < lastScrollY);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div className={`header-container ${isVisible ? "visible" : "hidden"}`}>
      {/* Mobile Layout: Hamburger + Logo */}
      <div className="mobile-header-left">
        <div className="hamburger-menu" onClick={toggleMenu}>
          <div className={`hamburger-line ${isMenuOpen ? "open" : ""}`}></div>
          <div className={`hamburger-line ${isMenuOpen ? "open" : ""}`}></div>
          <div className={`hamburger-line ${isMenuOpen ? "open" : ""}`}></div>
        </div>
        <div className="logo-container mobile-logo">
          <img src={logo} alt="Logo" className="logo-pharo" />
        </div>
      </div>

      {/* Desktop Logo */}
      <div className="logo-container desktop-logo">
        <img src={logo} alt="Logo" className="logo-pharo" />
      </div>

      {/* Desktop Navigation */}
      <div className="middle-nav-container desktop-nav">
        <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>
        <Link to="/destination" className={isActive('/destination') ? 'active' : ''}>Destination</Link>
        <Link to="/journal" className={isActive('/journal') ? 'active' : ''}>Journal</Link>
        <Link to="/gallery" className={isActive('/gallery') ? 'active' : ''}>Gallery</Link>
        <img src={insect} alt="beetle" className="beetle-logo" />
      </div>

      {/* Mobile Navigation Panel */}
      <div className={`mobile-nav-panel ${isMenuOpen ? "open" : ""}`}>
        <div className="mobile-nav-header">
          <span className="mobile-nav-title">Menu</span>
          <div className="mobile-close-btn" onClick={closeMenu}>
            ×
          </div>
        </div>
        {/* navbar start here ............... */}
        <nav className="mobile-nav-items">
          <Link to="/" className={isActive('/') ? 'active' : ''} onClick={closeMenu}>Home</Link>
          <Link to="/destination" className={isActive('/destination') ? 'active' : ''} onClick={closeMenu}>Destination</Link>
          <Link to="/journal" className={isActive('/journal') ? 'active' : ''} onClick={closeMenu}>Journal</Link>
          <Link to="/gallery" className={isActive('/gallery') ? 'active' : ''} onClick={closeMenu}>Gallery</Link>
        </nav>
        <div className="mobile-nav-footer">
          <img src={insect} alt="beetle" className="mobile-beetle" />
          <img src={flag} alt="flag" className="mobile-flag" />
        </div>
      </div>

      <img src={flag} alt="flag" className="flag-one" />
    </div>
  );
};

export default Header;
