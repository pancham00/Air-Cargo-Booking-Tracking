import { useState } from "react";

const AdminSearch = ({ onSearch }) => {
  const [refId, setRefId] = useState("");

  const submit = (e) => {
    e.preventDefault();
    onSearch(refId);
  };

  return (
    <form onSubmit={submit}>
      <input
        placeholder="Booking Ref ID"
        value={refId}
        onChange={(e) => setRefId(e.target.value)}
        required
      />
      <button>Fetch Booking</button>
    </form>
  );
};

export default AdminSearch;
