const Timeline = ({ events }) => {
  return (
    <ul>
      {events.map((event, index) => (
        <li key={index}>
          <strong>{event.type}</strong>
          <div>Location: {event.location}</div>
          {event.flightNumber && (
            <div>Flight: {event.flightNumber}</div>
          )}
          <small>{new Date(event.time).toLocaleString()}</small>
        </li>
      ))}
    </ul>
  );
};

export default Timeline;
