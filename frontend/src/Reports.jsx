import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";
import "./Reports.css";

export default function Reports() {
  const [events, setEvents] = useState([]);
  const [attendees, setAttendees] = useState([]);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    if (storedName) setUsername(storedName);
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const eventRes = await axios.get("http://localhost:9002/events");
      const attendeeRes = await axios.get("http://localhost:9002/attendees");
      setEvents(eventRes.data);
      setAttendees(attendeeRes.data);
    } catch (err) {
      console.error("Error fetching report data:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("userName");
    window.location.href = "/";
  };

  return (
    <div className="dashboard-layout">
      <Sidebar onLogout={handleLogout} />

      <main className="reports-main">
        <header className="reports-header">
          <h1>📊 Reports Dashboard</h1>
          <p className="subtitle">Overview of events and attendees</p>
          <span className="welcome">Welcome, <b>{username}</b></span>
        </header>

        <section className="report-section">
          <div className="report-card">
            <h2>📅 Total Events</h2>
            <p className="report-value">{events.length}</p>
          </div>

          <div className="report-card">
            <h2>👥 Total Attendees</h2>
            <p className="report-value">{attendees.length}</p>
          </div>
        </section>

        <section className="detailed-report">
          <h2>🗂 Event Summary</h2>
          {events.length > 0 ? (
            <table className="report-table">
              <thead>
                <tr>
                  <th>Event Title</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Attendees</th>
                </tr>
              </thead>
              <tbody>
                {events.map((e) => {
                  const count = attendees.filter(
                    (a) => a.event === e.title
                  ).length;
                  return (
                    <tr key={e.id}>
                      <td>{e.title}</td>
                      <td>{e.date}</td>
                      <td>{e.status}</td>
                      <td>{count}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <p className="no-data">No events available for reporting 🕊️</p>
          )}
        </section>
      </main>
    </div>
  );
}
