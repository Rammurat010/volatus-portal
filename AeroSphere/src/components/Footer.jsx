import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const divisions = [
    "Volatus Unmanned Services",
    "Volatus Drones Canada",
    "Volatus Drones",
    "Volatus Aerospatial",
    "Drone Delivery Canada",
    "Canadian Air National",
    "Synergy Aviation",
    "iRed",
    "UAVHUB",
    "The Drone Mentor",
    "Drones in Ed",
  ];

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Divisions", path: "/divisions" },
    { name: "Contact", path: "/contact" },
    { name: "Newsletter", path: "/newsletter" },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>VOLATUS AEROSPACE GROUP</h3>
            <p>The sky is not the limit. It's where we begin...</p>
          </div>

          <div className="footer-section">
            <h4>Our Divisions</h4>
            <ul>
              {divisions.slice(0, 6).map((division) => (
                <li key={division}>
                  <Link to="/divisions">{division}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact</h4>
            <div className="contact-info">
              <p>📞 855-670-2618</p>
              <p>✉️ info@volatusaerospace.com</p>
              <p>📍 Canada Headquarters</p>
            </div>
            <div className="social-links">
              <a href="#" aria-label="LinkedIn">
                LinkedIn
              </a>
              <a href="#" aria-label="Twitter">
                Twitter
              </a>
              <a href="#" aria-label="Facebook">
                Facebook
              </a>
              <a href="#" aria-label="YouTube">
                YouTube
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Volatus Aerospace Corp. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
