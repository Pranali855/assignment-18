import React from "react";
import "./Contact.css";
import Navbar from "./Navbar";

function Contact() {
  return (
    <div className="container">
      <Navbar />

      <h1 className="heading">Contact</h1>

      <p className="contact-subtitle">
        We’d love to hear from you. Get in touch with us!
      </p>

      <div className="contact-wrapper">
        <div className="contact-info">
          <h2>Blue Ocean Hotel</h2>
          <p> Mumbai, India</p>
          <p> +91 98765 43210</p>
          <p>info@blueoceanhotel.com</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;