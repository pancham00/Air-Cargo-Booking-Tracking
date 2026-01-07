import { useState } from "react";
import { trackBooking } from "../api/bookingApi";


const TrackBooking = ({ isAdmin }) => {
  const [refId, setRefId] = useState("");
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState("");

  const fetchBooking = async (id) => {
    try {
      const res = await trackBooking(id);
      setBooking(res.data);
      setError("");
    } catch {
      setError("❌ Booking not found");
      setBooking(null);
    }
  };

  return (
    <div>
      <h1>📦 Track Booking</h1>

      <input
        placeholder="Enter Ref ID"
        value={refId}
        onChange={(e) => setRefId(e.target.value)}
      />
      <button onClick={() => fetchBooking(refId)}>Track</button>

      {error && <p>{error}</p>}

      {booking && (
        <div style={{ marginTop: 20 }}>
          <h3>
            {booking.origin} → {booking.destination}
            
          </h3>

          <h4>Status: {booking.status}</h4>

          <h4>Timeline</h4>
         

          {booking.timeline?.length > 0 ? (
            booking.timeline.map((t, i) => (
              <div key={i}>
                ✅ {t.event} — {t.location}
                <small> ({new Date(t.time).toLocaleString()})</small>
              </div>
            ))
          ) : (
            <p>No timeline available</p>
          )}
          

        
         
        </div>
      )}
    

    </div>
  );
};

export default TrackBooking;
