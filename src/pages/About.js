import React from "react";
import "../assets/About.css"; 

function About() {
  return (
    <div className="about-page">
      <h1>About Us</h1>
      <p>
        Welcome to <strong> My React App </strong>   
        We are ............................................
      </p>

      <h2>🌟 What We Do</h2>
      <ul>
        <li>⚡ Develop fast and responsive web apps</li>
        <li>🎨 Deliver modern and user-friendly designs</li>
        <li>🔒 Ensure security and performance</li>
        <li>🤝 Provide excellent customer support</li>

      </ul>

      <h2>📍 Our Mission</h2>
      <p>
        Our mission is to make technology simple, powerful, and accessible for
        everyone.
      </p>
    </div>
  );
}

export default About;
