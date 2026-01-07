import { useState } from "react";

const BookingSearch = ({ onSearch }) => {
  const [refId, setRefId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (refId.trim()) onSearch(refId);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Booking Ref ID"
        value={refId}
        onChange={(e) => setRefId(e.target.value)}
      />
      <button type="submit">Track</button>
    </form>
  );
};

export default BookingSearch;
