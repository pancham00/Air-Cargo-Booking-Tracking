import mongoose from "mongoose";

const flightSchema = new mongoose.Schema({
  flight_number: String,
  airline: String,
  origin: String,
  destination: String,
  departure_time: Date,
  arrival_time: Date,
});

export default mongoose.model("Flight", flightSchema);
