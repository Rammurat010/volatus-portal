import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Divisions.css";

const Divisions = () => {
  const [divisions, setDivisions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDivisions = async () => {
      try {
        const response = await axios.get("/api/divisions");
        setDivisions(response.data);
      } catch (error) {
        console.error("Error fetching divisions:", error);
        // Fallback data
        setDivisions([
          {
            name: "Volatus Unmanned Services",
            description: "Professional unmanned aerial services",
          },
          {
            name: "Volatus Drones Canada",
            description: "Canadian drone sales and services",
          },
          {
            name: "Volatus Drones",
            description: "Comprehensive drone solutions",
          },
          {
            name: "Volatus Aerospatial",
            description: "Aerospace innovation and technology",
          },
          {
            name: "Drone Delivery Canada",
            description: "Revolutionary drone delivery services",
          },
          {
            name: "Canadian Air National",
            description: "National aviation services",
          },
          {
            name: "Synergy Aviation",
            description: "Aviation partnership solutions",
          },
          { name: "iRed", description: "Innovative technology solutions" },
          { name: "UAVHUB", description: "UAV community and resources" },
          {
            name: "The Drone Mentor",
            description: "Drone education and training",
          },
          { name: "Drones in Ed", description: "Educational drone programs" },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchDivisions();
  }, []);

  if (loading) {
    return <div className="loading">Loading divisions...</div>;
  }

  return (
    <div className="divisions">
      <div className="container">
        <div className="divisions-header">
          <h1>Our Business Divisions</h1>
          <p>Explore the diverse companies under the Volatus Aerospace Group</p>
        </div>

        <div className="divisions-grid">
          {divisions.map((division, index) => (
            <div key={index} className="division-item">
              <h3>{division.name}</h3>
              <p>{division.description}</p>
              <button className="btn-division">Explore Division</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Divisions;
