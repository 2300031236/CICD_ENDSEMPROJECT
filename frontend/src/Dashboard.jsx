import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import "./Styles.css";

const Dashboard = () => {
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const n = localStorage.getItem("userName");
    if (n) setUserName(n);
    else navigate("/login");
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("userName");
    navigate("/");
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <Sidebar onLogout={handleLogout} />

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Header */}
        <header className="dashboard-header">
          <h1>
            Welcome back, <span className="highlight">{userName || "Admin"}</span> 👋
          </h1>
          <button className="logout-top-btn" onClick={handleLogout}>
            Logout
          </button>
        </header>

        {/* Stats Section */}
        <section className="metrics">
          <div className="metric-card">
            <div className="metric-icon events">📅</div>
            <div>
              <div className="metric-value">2</div>
              <div className="metric-label">Live Events</div>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon upcoming">🕒</div>
            <div>
              <div className="metric-value">5</div>
              <div className="metric-label">Upcoming Events</div>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon events">👥</div>
            <div>
              <div className="metric-value">1,284</div>
              <div className="metric-label">Total Attendees</div>
            </div>
          </div>
        </section>

        {/* Events Section */}
        <section className="events-section">
          <div className="section-row">
            <h2>Current Events</h2>
            <div className="controls">
              <div className="search">
                <span>🔍</span>
                <input placeholder="Search events..." />
              </div>
              <div className="filter">Filter</div>
              <button
                className="add-event-fab"
                onClick={() => navigate("/events")}
              >
                + Manage Events
              </button>
            </div>
          </div>

          {/* Event Cards */}
          <div className="event-grid">
            <div className="event-card">
              <div className="event-media">Image</div>
              <div className="event-body">
                <h3 className="event-title">Annual Tech Summit 2025</h3>
                <div className="event-meta">
                  <span className="status-badge status-live">Live</span>
                  <span>Oct 15, 2025</span>
                </div>
                <p>
                  A yearly summit bringing the brightest tech leaders together.
                </p>
                <div className="event-actions">
                  <button
                    className="btn-ghost"
                    onClick={() => navigate("/events")}
                  >
                    Manage
                  </button>
                  <button className="btn-primary">View</button>
                </div>
              </div>
            </div>

            <div className="event-card">
              <div className="event-media">Image</div>
              <div className="event-body">
                <h3 className="event-title">Marketing Strategy Workshop</h3>
                <div className="event-meta">
                  <span className="status-badge status-upcoming">Upcoming</span>
                  <span>Nov 02, 2025</span>
                </div>
                <p>
                  Hands-on workshop helping teams craft effective marketing
                  campaigns.
                </p>
                <div className="event-actions">
                  <button
                    className="btn-ghost"
                    onClick={() => navigate("/events")}
                  >
                    Manage
                  </button>
                  <button className="btn-primary">View</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
