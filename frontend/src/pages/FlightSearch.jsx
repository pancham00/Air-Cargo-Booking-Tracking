import { useState } from "react";
import FlightSearchForm from "../components/FlightSearchForm";
import DirectFlights from "../components/DirectFlights";
import TransitFlights from "../components/TransitFlights";
import CreateBookingForm from "../components/CreateBookingForm";
import { searchFlights } from "../api/flightApi";

const FlightSearch = () => {
  const [direct, setDirect] = useState([]);
  const [transit, setTransit] = useState([]);
  const [selectedFlights, setSelectedFlights] = useState(null);

  const handleSearch = async (data) => {
    try {
      const res = await searchFlights({
        origin: data.origin,
        destination: data.destination,
        date: data.date, // ✅ backend expects `date`
      });

      // ✅ backend response keys
      setDirect(res.directFlights || []);
      setTransit(res.transitRoute || []);
      setSelectedFlights(null);
    } catch (err) {
      console.error("Flight search failed", err);
      setDirect([]);
      setTransit([]);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>✈️ Search Flights</h1>

      <FlightSearchForm onSearch={handleSearch} />

      <DirectFlights flights={direct} onSelect={setSelectedFlights} />
      <TransitFlights routes={transit} onSelect={setSelectedFlights} />

      {selectedFlights && (
        <CreateBookingForm flights={selectedFlights} />
      )}
    </div>
  );
};

export default FlightSearch;
