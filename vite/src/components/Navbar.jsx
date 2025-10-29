import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ onSearchClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="navbar" id="navbar">
      <div className="nav-content">
        {/* ===== Logo ===== */}
        <div className="logo">
          <div className="logo-circle">
            <img src="/logo.jpg" alt="Logo" className="logo-img" />
          </div>
        </div>

        {/* ===== Center Navigation Menu ===== */}
        <div
          className={`nav-wrapper ${isMenuOpen ? "active" : ""}`}
          id="navWrapper"
        >
          <ul className="nav-menu">
            <li>
              <Link
                to="/"
                className={location.pathname === "/" ? "active" : ""}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/course"
                className={location.pathname === "/course" ? "active" : ""}
                onClick={() => setIsMenuOpen(false)}
              >
                Courses
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={location.pathname === "/about" ? "active" : ""}
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={location.pathname === "/contact" ? "active" : ""}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                to="/events"
                className={location.pathname === "/events" ? "active" : ""}
                onClick={() => setIsMenuOpen(false)}
              >
                Events
              </Link>
            </li>
          </ul>
        </div>

        {/* ===== Right Side Buttons ===== */}
        <div className="nav-actions">
          {/* Search Button */}
          <button
            className="search-btn"
            id="searchBtn"
            onClick={onSearchClick}
            aria-label="Search"
          >
            <i className="fas fa-magnifying-glass"></i>
          </button>

          {/* Menu Toggle (Mobile) */}
          <button
            className="menu-toggle"
            id="menuToggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
