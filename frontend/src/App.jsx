import { Route, Routes } from "react-router-dom";

import Home from "./Home.jsx";
import Signup from "./Signup.jsx";
import Login from "./Login.jsx";
import Dashboard from "./Dashboard.jsx";
import EventCRUD from "./EventCRUD.jsx";
import Attendees from "./Attendees.jsx";
import Reports from "./Reports.jsx";
import Layout from "./Layout.jsx";

// 🔥 OTP Pages
import ForgotPassword from "./ForgotPassword.jsx";
import VerifyOtp from "./VerifyOtp.jsx";
import ResetPassword from "./ResetPassword.jsx";

function App() {
  return (
    <Routes>

      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />

      {/* OTP routes (public, no sidebar) */}
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/verify-otp" element={<VerifyOtp />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* Private routes (with sidebar layout) */}
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/events" element={<EventCRUD />} />
        <Route path="/attendees" element={<Attendees />} />
        <Route path="/reports" element={<Reports />} />
      </Route>

    </Routes>
  );
}

export default App;
