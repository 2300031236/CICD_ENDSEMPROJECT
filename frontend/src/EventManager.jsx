import React, { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";
import "./Styles.css"; // use your main Styles.css for unified design

export default function EventManager() {
  const [username, setUsername] = useState("");
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({
    title: "",
    date: "",
    status: "Upcoming",
    description: "",
  });

  // Fetch username and events on mount
  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    if (storedName) setUsername(storedName);
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://localhost:9002/events");

      setEvents(res.data);
    } catch (err) {
      console.error("Error fetching events:", err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.date || !form.description) {
      alert("Please fill all fields");
      return;
    }
    try {
      await axios.post("http://localhost:9002/events", form);
      setForm({ title: "", date: "", status: "Upcoming", description: "" });
      fetchEvents();
    } catch (err) {
      console.error("Error adding event:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:9002/events/${id}`);
      fetchEvents();
    } catch (err) {
      console.error("Error deleting event:", err);
    }
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar (shared layout) */}
      <Sidebar />

      {/* Main Event Manager */}
      <div className="event-container">
        {/* Header */}
        <header className="event-header">
          <h2>📅 Manage Events</h2>
          <span className="welcome-text">
            Welcome, <b>{username}</b>
          </span>
        </header>

        {/* Add Event Form */}
        <div className="add-event-card">
          <h3>Add New Event</h3>
          <form className="event-form" onSubmit={handleSubmit}>
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              name="title"
              placeholder="Enter event title"
              value={form.title}
              onChange={handleChange}
            />

            <label htmlFor="date">Date</label>
            <input
              id="date"
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
            />

            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option>Upcoming</option>
              <option>Ongoing</option>
              <option>Completed</option>
            </select>

            <label htmlFor="description">Description</label>
            <input
              id="description"
              type="text"
              name="description"
              placeholder="Short description"
              value={form.description}
              onChange={handleChange}
            />

            <button type="submit" className="add-event-btn">
              + Add Event
            </button>
          </form>
        </div>

        {/* Events Grid */}
        <section className="event-list">
          <h2>Your Events</h2>
          <div className="event-grid">
            {events.length > 0 ? (
              events.map((event) => (
                <div key={event.id} className="event-card">
                  <div className="event-card-header">
                    <h4>{event.title}</h4>
                    <span className={`status ${event.status.toLowerCase()}`}>
                      {event.status}
                    </span>
                  </div>
                  <p className="event-date">📅 {event.date}</p>
                  <p className="event-description">{event.description}</p>
                  <div className="event-actions">
                    <button className="btn-edit">Edit</button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(event.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-events">No events yet — add your first one 🚀</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
