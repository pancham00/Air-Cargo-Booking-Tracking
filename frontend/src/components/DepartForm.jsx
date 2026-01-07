import { useState } from "react";
import { departBooking } from "../api/bookingApi";

const DepartForm = ({ booking, onUpdate }) => {
  const [location, setLocation] = useState("");
  const [flightNumber, setFlightNumber] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    await departBooking(booking.ref_id, {
      location,
      flightNumber,
    });

    onUpdate();
  };

  return (
    <form onSubmit={submit}>
      <h3>✈️ Depart Booking</h3>

      <input
        placeholder="Departure Location (DEL)"
        onChange={(e) => setLocation(e.target.value)}
        required
      />

      <input
        placeholder="Flight Number (optional)"
        onChange={(e) => setFlightNumber(e.target.value)}
      />

      <button>Mark Departed</button>
    </form>
  );
};

export default DepartForm;
