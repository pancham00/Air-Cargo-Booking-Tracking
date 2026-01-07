import Timeline from "./Timeline";

const BookingDetail = ({ booking }) => {
  if (!booking) return null;

  return (
    <div>
      <h2>Booking Details</h2>

      <p><b>Ref ID:</b> {booking.ref_id}</p>
      <p><b>Route:</b> {booking.origin} → {booking.destination}</p>
      <p><b>Pieces:</b> {booking.pieces}</p>
      <p><b>Weight:</b> {booking.weight_kg} kg</p>
      <p><b>Status:</b> {booking.status}</p>

      <h3>Tracking Timeline</h3>
      <Timeline events={booking.timeline} />
    </div>
  );
};

export default BookingDetail;
