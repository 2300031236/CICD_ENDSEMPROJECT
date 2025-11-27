import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Styles.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* --- Navbar --- */}
      <header className="home-nav">
        <div className="logo">EventFlow</div>
        <nav className="nav-links">
          <Link to="/login" className="nav-link">
            <span className="login-icon">🔐</span> Login
          </Link>
          <Link to="/signup" className="btn-signup">
            Sign Up
          </Link>
        </nav>
      </header>

      {/* --- Hero Section --- */}
      <main className="hero-section">
        <div className="hero-text">
          <h1>
            Manage <span>Events</span> <br /> Seamlessly & Beautifully
          </h1>
          <p>
            Welcome to <b>EventFlow</b>, the ultimate solution for event planning,
            attendee tracking, and real-time analytics — all in one elegant
            dashboard.
          </p>

          {/* --- Buttons --- */}
          <div className="hero-actions">
            <Link to="/signup" className="cta-primary">
              Get Started
            </Link>
            <Link to="/login" className="cta-secondary">
              Try Demo
            </Link>
            <button
              className="hero-btn video"
              onClick={() =>
                window.open("https://youtu.be/dQw4w9WgXcQ", "_blank")
              }
            >
              ▶️ Watch Demo
            </button>
          </div>
        </div>

        {/* --- Illustration --- */}
        <div className="hero-image">
          <div className="mock-dashboard">
            <div className="mock-topbar"></div>
            <div className="mock-cards">
              <div className="mock-card purple"></div>
              <div className="mock-card blue"></div>
              <div className="mock-card orange"></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
