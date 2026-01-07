import axios from "axios";

const AdminControls = ({ booking, isAdmin, refreshBooking }) => {
  if (!isAdmin) {
    return (
      <p style={{ color: "red", marginTop: "10px" }}>
        🔒 Admin access required to update status
      </p>
    );
  }

  const callAction = async (action) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/bookings/${booking.ref_id}/${action}`,
        {
          location:
            action === "depart"
              ? booking.origin
              : booking.destination,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "x-admin": "true",
          },
        }
      );

      refreshBooking(); // 🔄 auto refresh after action
    } catch (err) {
      alert("❌ Action failed");
    }
  };

  return (
    <div
      style={{
        marginTop: 20,
        borderTop: "1px solid #ccc",
        paddingTop: "10px",
      }}
    >
      <h4>🛠 Admin Actions</h4>

      {/* DEPART */}
      <button
        disabled={booking.status !== "BOOKED"}
        onClick={() => callAction("depart")}
      >
        Depart
      </button>

      {/* ARRIVE */}
      <button
        disabled={booking.status !== "DEPARTED"}
        onClick={() => callAction("arrive")}
        style={{ marginLeft: "10px" }}
      >
        Arrive
      </button>

      {/* DELIVER */}
      <button
        disabled={booking.status !== "ARRIVED"}
        onClick={() => callAction("deliver")}
        style={{ marginLeft: "10px" }}
      >
        Deliver
      </button>

      {/* CANCEL */}
      <button
        disabled={
          booking.status === "ARRIVED" ||
          booking.status === "DELIVERED" ||
          booking.status === "CANCELLED"
        }
        onClick={() => callAction("cancel")}
        style={{
          marginLeft: "10px",
          background: "red",
          color: "white",
        }}
      >
        Cancel
      </button>
    </div>
  );
};

export default AdminControls;
