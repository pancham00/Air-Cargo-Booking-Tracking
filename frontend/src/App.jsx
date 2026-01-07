import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import FlightSearch from "./pages/FlightSearch";
import TrackBooking from "./pages/TrackBooking";
import AdminPanel from "./pages/AdminPanel";
import Home from "./pages/Home";

function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <BrowserRouter>
      <div style={{ padding: "20px" }}>
      

        <Routes>
          {/* 🏠 FIRST SCREEN */}
          <Route path="/" element={<Home />} />

          {/* 🔍 SEARCH FLIGHT */}
          <Route path="/search" element={<FlightSearch />} />

          {/* 📦 TRACK BOOKING */}
          <Route
            path="/track"
            element={<TrackBooking />}
          />

          {/* 🛠 ADMIN PANEL */}
          <Route
            path="/admin"
            element={<AdminPanel isAdmin={isAdmin} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
