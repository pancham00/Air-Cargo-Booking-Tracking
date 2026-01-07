import { useEffect, useState } from "react";
import axios from "axios";
import AdminControls from "../components/AdminControls";

const AdminPanel = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/bookings/admin/all",
      { headers: { "x-admin": "true" } }
    );
    setBookings(res.data);
  };

  useEffect(() => {
    if (isAdmin) fetchBookings();
  }, [isAdmin]);

  // 🔐 ADMIN LOGIN SCREEN
  if (!isAdmin) {
    return (
      <div style={{ padding: "40px" }}>
        <h2>🔐 Admin Login</h2>
        <button
          onClick={() => setIsAdmin(true)}
          style={{
            padding: "10px 15px",
            background: "green",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Login as Admin
        </button>
      </div>
    );
  }

  // 🛠 ADMIN DASHBOARD
  return (
    <div>
      <h2>🛠 Admin Dashboard</h2>

      <button
        onClick={() => setIsAdmin(false)}
        style={{
          background: "red",
          color: "white",
          padding: "6px 10px",
          border: "none",
          marginBottom: "20px",
        }}
      >
        Logout
      </button>

      {bookings.map((booking) => (
        <div
          key={booking.ref_id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h4>Ref ID: {booking.ref_id}</h4>
          <p>
            {booking.origin} → {booking.destination}
          </p>
          <p>Status: <b>{booking.status}</b></p>

          <AdminControls
            booking={booking}
            isAdmin={true}
            refreshBooking={fetchBookings}
          />
        </div>
      ))}
    </div>
  );
};

export default AdminPanel;
