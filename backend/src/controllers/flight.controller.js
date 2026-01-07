const Flight = require("../models/Flight");

exports.searchFlights = async (req, res) => {
  const { origin, destination, date } = req.query;
  const start = new Date(date);
  const end = new Date(date);
  end.setDate(end.getDate() + 1);

  const direct = await Flight.find({
    origin,
    destination,
    departureTime: { $gte: start, $lte: end }
  });

  const firstLeg = await Flight.find({
    origin,
    departureTime: { $gte: start, $lte: end }
  });

  let transit = [];

  for (let f1 of firstLeg) {
    const secondLeg = await Flight.findOne({
      origin: f1.destination,
      destination,
      departureTime: { $gte: f1.arrivalTime, $lte: end }
    });

    if (secondLeg) {
      transit.push({ f1, f2: secondLeg });
      break;
    }
  }

  res.json({ direct, transit });
};
