import { cancelBooking } from "../api/bookingApi";

const CancelBooking = ({ booking, onUpdate }) => {
  if (
    booking.status === "ARRIVED" ||
    booking.status === "DELIVERED" ||
    booking.status === "CANCELLED"
  ) {
    return null;
  }

  const handleCancel = async () => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;

    await cancelBooking(booking.ref_id);
    onUpdate();
  };

  return (
    <button style={{ background: "red", color: "white" }} onClick={handleCancel}>
      ❌ Cancel Booking
    </button>
  );
};

export default CancelBooking;
