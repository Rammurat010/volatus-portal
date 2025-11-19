import React from "react";
import "./Services.css";

const Services = () => {
  const services = [
    {
      title: "Unmanned Aerial Services",
      description:
        "Professional drone operations for various industries including agriculture, construction, and infrastructure inspection.",
      features: [
        "Aerial Photography",
        "Surveying & Mapping",
        "Infrastructure Inspection",
      ],
    },
    {
      title: "Drone Delivery Solutions",
      description:
        "Revolutionary drone delivery services for medical supplies, e-commerce, and logistics.",
      features: [
        "Medical Delivery",
        "E-commerce Logistics",
        "Emergency Response",
      ],
    },
    {
      title: "Aerospace Innovation",
      description:
        "Cutting-edge aerospace technology development and research services.",
      features: ["R&D Services", "Technology Integration", "System Design"],
    },
    {
      title: "Education & Training",
      description:
        "Comprehensive drone education programs and professional training courses.",
      features: [
        "Pilot Training",
        "Educational Programs",
        "Professional Development",
      ],
    },
  ];

  return (
    <div className="services">
      <div className="container">
        <div className="services-header">
          <h1>Our Services</h1>
          <p>
            Comprehensive aerospace and drone solutions for modern challenges
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              <button className="btn-service">Learn More</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
