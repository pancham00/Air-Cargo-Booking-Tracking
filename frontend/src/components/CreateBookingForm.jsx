import { useState } from "react";
import axios from "axios";

const CreateBookingForm = ({ flights }) => {
  const [pieces, setPieces] = useState(1);
  const [weight, setWeight] = useState(10);
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!flights || flights.length === 0) return null;

  const origin = flights[0].origin;
  const destination = flights[flights.length - 1].destination;

  const handleCreate = async () => {
    try {
      setLoading(true);

      const res = await axios.post("http://localhost:5000/api/bookings", {
        origin,
        destination,
        pieces,
        weight_kg: weight
      });

      setBooking(res.data);
    } catch (err) {
      alert("Booking failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ border: "2px solid black", padding: "15px", marginTop: "20px" }}>
      <h3>Create Booking</h3>

      <p>
        Route: <strong>{origin} → {destination}</strong>
      </p>

      <input
        type="number"
        placeholder="Pieces"
        value={pieces}
        onChange={(e) => setPieces(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <br /><br />

      <button onClick={handleCreate} disabled={loading}>
        {loading ? "Creating..." : "Create Booking"}
      </button>

      {booking && (
        <div style={{ marginTop: "10px", color: "green" }}>
          ✅ Booking Created  
          <br />
          Ref ID: <strong>{booking.ref_id}</strong>
          <br />
          Status: {booking.status}
        </div>
      )}
    </div>
  );
};

export default CreateBookingForm;
