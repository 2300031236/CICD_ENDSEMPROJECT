import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  BarChart3,
  LogOut,
} from "lucide-react"; // ✅ same icons as Dashboard
import "./Styles.css";

export default function EventCRUD() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({
    title: "",
    date: "",
    status: "Upcoming",
    description: "",
  });
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

 const API_URL = "http://localhost:9001/events";

  const userName = localStorage.getItem("userName") || "User";

  const getEvents = async () => {
    try {
      const res = await axios.get(API_URL);
      setEvents(res.data);
    } catch (err) {
      console.error("Error fetching events:", err);
    }
  };

  useEffect(() => {
    getEvents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) await axios.put(`${API_URL}/${editId}`, form);
      else await axios.post(API_URL, form);
      setForm({ title: "", date: "", status: "Upcoming", description: "" });
      setEditId(null);
      getEvents();
    } catch (err) {
      console.error("Error saving event:", err);
    }
  };

  const deleteEvent = async (id) => {
    if (window.confirm("Delete this event?")) {
      await axios.delete(`${API_URL}/${id}`);
      getEvents();
    }
  };

  const editEvent = (event) => {
    setEditId(event.id);
    setForm({
      title: event.title,
      date: event.date,
      status: event.status,
      description: event.description,
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("userName");
    navigate("/");
  };

  return (
    <div className="layout-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <h2>
            Event<span>Flow</span>
          </h2>
        </div>

        <nav className="sidebar-menu">
          <Link to="/dashboard" className="sidebar-link">
            <LayoutDashboard className="icon" />
            <span>Dashboard</span>
          </Link>
          <Link to="/events" className="sidebar-link active">
            <CalendarDays className="icon" />
            <span>Events</span>
          </Link>
          <Link to="/attendees" className="sidebar-link">
            <Users className="icon" />
            <span>Attendees</span>
          </Link>
          <Link to="/reports" className="sidebar-link">
            <BarChart3 className="icon" />
            <span>Reports</span>
          </Link>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          <LogOut className="icon" />
          <span>Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="layout-content">
        <header className="dashboard-header">
          <h1>Manage Events</h1>
          <span className="welcome-text">
            Welcome, <b>{userName}</b> 👋
          </span>
        </header>

        {/* Add Event Form */}
        <div className="crud-card">
          <h2>{editId ? "Update Event" : "Add New Event"}</h2>
          <form className="crud-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Title"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <input
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option>Upcoming</option>
              <option>Live</option>
              <option>Completed</option>
            </select>
            <input
              type="text"
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
            <button type="submit" className="add-btn">
              {editId ? "Update" : "+ Add Event"}
            </button>
          </form>
        </div>

        {/* Events List */}
       <section className="event-list">
  <h2>All Events</h2>

  {events.length > 0 ? (
    <table className="event-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Date</th>
          <th>Status</th>
          <th>Description</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {events.map((ev, index) => (
          <tr key={ev.id}>
            <td>{index + 1}</td>
            <td className="table-title">{ev.title}</td>
            <td>{ev.date}</td>

            <td>
              <span className={`status-badge ${ev.status.toLowerCase()}`}>
                {ev.status}
              </span>
            </td>

            <td className="table-desc">{ev.description}</td>

            <td className="table-actions">
              <button className="btn-edit" onClick={() => editEvent(ev)}>
                ✏️ Edit
              </button>
              <button className="btn-delete" onClick={() => deleteEvent(ev.id)}>
                🗑 Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ) : (
    <p className="no-events">No events yet — add your first one 🚀</p>
  )}
</section>

      </main>
    </div>
  );
}
