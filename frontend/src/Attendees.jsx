import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";
import "./Styles.css";

export default function Attendees() {
  const [attendees, setAttendees] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    event: "",
  });
  const [username, setUsername] = useState("");

  const API_URL = "http://localhost:9002/attendees"; // ✅ FIXED PORT

  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    if (storedName) setUsername(storedName);
    fetchAttendees();
  }, []);

  const fetchAttendees = async () => {
    try {
      const res = await axios.get(API_URL);
      setAttendees(res.data);
    } catch (err) {
      console.error("Error fetching attendees:", err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.event) {
      alert("Please fill all fields");
      return;
    }
    try {
      await axios.post(API_URL, form);
      setForm({ name: "", email: "", event: "" });
      fetchAttendees();
    } catch (err) {
      console.error("Error adding attendee:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchAttendees();
    } catch (err) {
      console.error("Error deleting attendee:", err);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="attendee-container">
        <header className="attendee-header">
          <h2>👥 Manage Attendees</h2>
          <span className="welcome-text">
            Welcome, <b>{username}</b>
          </span>
        </header>

        {/* Add Attendee Form */}
        <div className="add-attendee-card">
          <h3>Add New Attendee</h3>
          <form onSubmit={handleSubmit} className="attendee-form">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="event"
              placeholder="Event Name"
              value={form.event}
              onChange={handleChange}
              required
            />
            <button type="submit" className="add-attendee-btn">
              ➕ Add Attendee
            </button>
          </form>
        </div>

        {/* Attendee List */}
        <section className="attendee-table-section">
          <h2>All Attendees</h2>

          {attendees.length > 0 ? (
            <table className="attendee-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Event</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {attendees.map((a, index) => (
                  <tr key={a.id}>
                    <td>{index + 1}</td>
                    <td>{a.name}</td>
                    <td>{a.email}</td>
                    <td>{a.event}</td>
                    <td>
                      <button
                        onClick={() => handleDelete(a.id)}
                        className="btn-delete"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="no-attendees">No attendees yet 🕊️</p>
          )}
        </section>
      </div>
    </div>
  );
}
