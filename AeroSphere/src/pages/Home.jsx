import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>The Sky Is Not the Limit.</h1>
            <h2>IT'S WHERE WE BEGIN...</h2>
            <p>
              Leading the future of aerospace innovation and drone technology
            </p>
            <div className="hero-buttons">
              <Link to="/services" className="btn btn-primary">
                Our Services
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Divisions */}
      <section className="featured-divisions">
        <div className="container">
          <h2>Our Business Divisions</h2>
          <div className="divisions-grid">
            {[
              "Volatus Unmanned Services",
              "Drone Delivery Canada",
              "Volatus Aerospatial",
              "The Drone Mentor",
            ].map((division) => (
              <div key={division} className="division-card">
                <h3>{division}</h3>
                <p>Innovative solutions in aerospace and drone technology</p>
                <Link to="/divisions">Learn More</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="newsletter-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Stay Updated</h2>
            <p>
              Subscribe to our newsletter for the latest news and innovations
            </p>
            <Link to="/newsletter" className="btn btn-primary">
              Subscribe Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
