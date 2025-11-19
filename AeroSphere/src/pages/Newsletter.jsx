import React, { useState } from "react";
import axios from "axios";
import "./Newsletter.css";

const Newsletter = () => {
  const [formData, setFormData] = useState({
    email: "",
    agreeToContact: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    try {
      await axios.post("/api/newsletter/subscribe", formData);
      setMessage("Thank you for subscribing to our newsletter!");
      setFormData({
        email: "",
        agreeToContact: false,
      });
    } catch (error) {
      setMessage("Error subscribing. Please try again.");
      console.error("Subscription error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="newsletter">
      <div className="container">
        <div className="newsletter-content">
          <div className="newsletter-header">
            <h1>VOLATUS AEROSPACE CORP. NEWSLETTER</h1>
            <p>
              Stay updated with the latest news, innovations, and promotions
              from Volatus Aerospace
            </p>
          </div>

          <div className="newsletter-form-container">
            <form onSubmit={handleSubmit} className="newsletter-form">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                />
              </div>

              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="agreeToContact"
                  name="agreeToContact"
                  checked={formData.agreeToContact}
                  onChange={handleChange}
                />
                <label htmlFor="agreeToContact">
                  I agree to be contacted for news and promotions
                </label>
              </div>

              <button
                type="submit"
                className="btn-subscribe"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Subscribing..." : "SUBSCRIBE"}
              </button>

              {message && (
                <div
                  className={`message ${
                    message.includes("Error") ? "error" : "success"
                  }`}
                >
                  {message}
                </div>
              )}
            </form>

            <div className="newsletter-info">
              <h3>Why Subscribe?</h3>
              <ul>
                <li>Latest industry news and updates</li>
                <li>Exclusive promotions and offers</li>
                <li>Innovation and technology insights</li>
                <li>Event invitations and webinars</li>
                <li>Company announcements and achievements</li>
              </ul>
            </div>
          </div>

          <div className="contact-info">
            <h3>CONTACT</h3>
            <p>855-670-2618</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;
