import Flight from "../models/Flight.js";

export const searchFlights = async (req, res) => {
  const { origin, destination, date } = req.body;

  // 🔥 date string -> start & end of day
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);

  const end = new Date(date);
  end.setHours(23, 59, 59, 999);

  const directFlights = await Flight.find({
    origin,
    destination,
    departureTime: {
      $gte: start,
      $lte: end
    }
  });

  if (directFlights.length > 0) {
    return res.json({
      type: "DIRECT",
      flights: directFlights
    });
  }

  // 🔁 TRANSIT LOGIC
  const firstLeg = await Flight.find({
    origin,
    departureTime: { $gte: start, $lte: end }
  });

  let transitRoutes = [];

  for (let f1 of firstLeg) {
    const f2 = await Flight.findOne({
      origin: f1.destination,
      destination,
      departureTime: { $gt: f1.arrivalTime }
    });

    if (f2) {
      transitRoutes.push([f1, f2]);
    }
  }

  res.json({
    type: "TRANSIT",
    routes: transitRoutes
  });
};
