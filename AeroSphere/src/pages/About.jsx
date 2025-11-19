import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about">
      <div className="container">
        <div className="about-content">
          <h1>About Volatus Aerospace</h1>
          <div className="about-sections">
            <section className="about-section">
              <h2>Our Mission</h2>
              <p>
                Volatus Aerospace is leading the future of aerospace innovation
                through cutting-edge drone technology and unmanned systems
                solutions. We believe the sky is not the limit - it's where we
                begin our journey to transform industries and push the
                boundaries of what's possible.
              </p>
            </section>

            <section className="about-section">
              <h2>Our Story</h2>
              <p>
                Founded with a vision to revolutionize the aerospace industry,
                Volatus Aerospace has grown into a comprehensive group of
                companies specializing in drone technology, unmanned services,
                aerospace innovation, and educational programs.
              </p>
            </section>

            <section className="about-section">
              <h2>Our Values</h2>
              <div className="values-grid">
                <div className="value-card">
                  <h3>Innovation</h3>
                  <p>Pushing the boundaries of aerospace technology</p>
                </div>
                <div className="value-card">
                  <h3>Excellence</h3>
                  <p>Delivering superior quality in all we do</p>
                </div>
                <div className="value-card">
                  <h3>Collaboration</h3>
                  <p>Working together to achieve greater heights</p>
                </div>
                <div className="value-card">
                  <h3>Sustainability</h3>
                  <p>Building a better future through technology</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
