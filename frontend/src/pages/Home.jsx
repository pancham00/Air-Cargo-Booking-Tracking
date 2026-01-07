import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>✈️ Air Cargo Booking & Tracking</h1>
      <p>Fast • Secure • Reliable Cargo Services</p>

      <div style={{ marginTop: "40px" }}>
        <button onClick={() => navigate("/search")}>
          🔍 Search Flights
        </button>

        <button
          onClick={() => navigate("/track")}
          style={{ marginLeft: "20px" }}
        >
          📦 Track Status
        </button>

        <button
          onClick={() => navigate("/Admin")}
          style={{ marginLeft: "20px" }}
        >
          🔐 Login
        </button>
      </div>
    </div>
  );
};

export default Home;
