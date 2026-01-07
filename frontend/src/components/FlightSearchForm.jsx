import { useState } from "react";

const FlightSearchForm = ({ onSearch }) => {
  const [form, setForm] = useState({
    origin: "",
    destination: "",
    date: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="origin"
        placeholder="Origin (DEL)"
        onChange={handleChange}
        required
      />
      <input
        name="destination"
        placeholder="Destination (BLR)"
        onChange={handleChange}
        required
      />
      <input
        type="date"
        name="date"
        onChange={handleChange}
        required
      />
      <button type="submit">Search Flights</button>
    </form>
  );
};

export default FlightSearchForm;
