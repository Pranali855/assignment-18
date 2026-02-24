import React from "react";
import "./Home.css";
import Navbar from "./Navbar";

function Home() {
  return (
    <div className="container">
      <Navbar />
      
      <div className="hero">
        <h1 className="hero-title">Welcome to Blue Ocean Hotel</h1>
        <p className="hero-subtitle">
          Luxury • Comfort • Affordable Stay
        </p>
        <button className="book-btn">Book Now</button>
      </div>
    </div>
  );
}

export default Home;