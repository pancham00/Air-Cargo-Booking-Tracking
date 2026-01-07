import express from "express";

const router = express.Router();

/*
  GET ROUTE
  /api/routes?origin=DEL&destination=BLR&date=2025-08-15
*/

router.get("/", async (req, res) => {
  const { origin, destination, date } = req.query;

  // abhi dummy response (baad me DB se flights aayengi)
  res.json({
    directFlights: [
      {
        flightNumber: "AI-203",
        airline: "Air India",
        origin,
        destination,
        departure: `${date}T09:00`,
        arrival: `${date}T11:30`,
      },
    ],
    transitRoute: [
      {
        flightNumber: "AI-101",
        origin,
        destination: "HYD",
        date,
      },
      {
        flightNumber: "AI-305",
        origin: "HYD",
        destination,
        date,
      },
    ],
  });
});

export default router;   // ✅ VERY IMPORTANT
