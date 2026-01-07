import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Flight from "../models/Flight.js";

const seedFlights = async () => {
  await connectDB();

  await Flight.deleteMany();

  await Flight.insertMany([
    {
      flightNumber: "AI101",
      airline: "Air India",
      origin: "PAT",
      destination: "DEL",
      departureTime: new Date("2026-03-19T08:00:00"),
      arrivalTime: new Date("2026-03-19T10:00:00")
    },
    {
      flightNumber: "AI202",
      airline: "IndiGo",
      origin: "DEL",
      destination: "BLR",
      departureTime: new Date("2026-03-19T12:00:00"),
      arrivalTime: new Date("2026-03-19T14:30:00")
    }
  ]);

  console.log("✅ Flights seeded");
  process.exit(0);
};

seedFlights();
