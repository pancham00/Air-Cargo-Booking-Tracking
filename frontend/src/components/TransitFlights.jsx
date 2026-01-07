const TransitFlights = ({ routes = [], onSelect }) => {
  if (!routes.length) {
    return <p>No transit routes</p>;
  }

  return (
    <div>
      <h3>Transit Routes</h3>

      {routes.map((flight, index) => (
        <div
          key={index}
          style={{
            border: "2px dashed #999",
            margin: "10px",
            padding: "10px",
            cursor: "pointer"
          }}
          onClick={() => onSelect([flight])}
        >
          <strong>{flight.flightNumber}</strong>
          <div>{flight.origin} → {flight.destination}</div>
          <div>Date: {flight.date}</div>
        </div>
      ))}
    </div>
  );
};

export default TransitFlights;
