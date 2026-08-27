import React from "react";
import { Link } from "react-router-dom";
import "../home.css";
import eventBackground from "../assets/event-background.png";

function Home() {
  return (
    <div className="home-page">

      <section
        id="home"
        className="home-section"
        style={{
          backgroundImage: `url(${eventBackground})`,
        }}
      >
        <div className="background-overlay"></div>

        <div className="home-content">
          <h1>Welcome to EventHub</h1>

          <p>
            Discover and participate in exciting events.
          </p>

          <Link to="/events">
            <button className="view-events-btn">
              Browse Events
            </button>
          </Link>
        </div>
      </section>

      <section id="about" className="about-section">
        <h2>About EventHub</h2>

        <p>
          EventHub is a simple and modern event booking platform.
          Discover different events, explore event details and
          participate in exciting experiences.
        </p>
      </section>

      <section id="contact" className="contact-section">
        <h2>Contact Us</h2>

        <div className="contact-box">
          <p>📧 eventhub@example.com</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 Hyderabad, India</p>
        </div>
      </section>

    </div>
  );
}

export default Home;