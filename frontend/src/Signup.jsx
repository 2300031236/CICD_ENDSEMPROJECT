import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Styles.css";

export default function Signup() {
  const [user, setUser] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post("http://localhost:9001/api/auth/register", user);

    // ✅ Accept both 200 (OK) and 201 (Created)
    if (res.status === 200 || res.status === 201) {
      alert(res.data.message || "Account created successfully!");
      navigate("/login");
    } else {
      alert(res.data.message || "Unexpected response. Please try again.");
    }
  } catch (err) {
    // ✅ Show backend's actual message if available
    const msg = err.response?.data?.message || "Signup failed! Try again.";
    alert(msg);
  }
};


  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Create an Account</h1>
        <p className="auth-subtext">
          Join <b>EventFlow</b> to manage and track your events like a pro 🚀
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group">
            <span className="icon">👤</span>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={user.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <span className="icon">📧</span>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={user.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <span className="icon">🔒</span>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={user.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="auth-btn">
            Sign Up
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?{" "}
          <Link to="/login" className="auth-link">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
