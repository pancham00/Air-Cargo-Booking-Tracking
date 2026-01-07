const DirectFlights = ({ flights = [], onSelect }) => {
  if (!flights.length) {
    return <p>No direct flights</p>;
  }

  return (
    <div>
      <h3>Direct Flights</h3>

      {flights.map((f, index) => (
        <div
          key={f.flightNumber || index} // ✅ unique key
          style={{
            border: "1px solid #ccc",
            margin: "8px",
            padding: "8px",
            cursor: "pointer"
          }}
          onClick={() => onSelect([f])}
        >
          <strong>{f.flightNumber}</strong><br />
          {f.origin} → {f.destination}
        </div>
      ))}
    </div>
  );
};

export default DirectFlights;
