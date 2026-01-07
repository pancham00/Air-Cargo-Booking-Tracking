import { useState } from "react";
import { arriveBooking } from "../api/bookingApi";

const ArriveForm = ({ booking, onUpdate }) => {
  const [location, setLocation] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    await arriveBooking(booking.ref_id, {
      location,
    });

    onUpdate();
  };

  return (
    <form onSubmit={submit}>
      <h3>📍 Arrive Booking</h3>

      <input
        placeholder="Arrival Location (BLR)"
        onChange={(e) => setLocation(e.target.value)}
        required
      />

      <button>Mark Arrived</button>
    </form>
  );
};

export default ArriveForm;
