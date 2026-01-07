import Flight from "../models/Flight.js";

export const getRoutes = async (origin, destination, date) => {
  const start = new Date(date);
  const end = new Date(date);
  end.setDate(end.getDate() + 1);

  const direct = await Flight.find({
    origin,
    destination,
    departureTime: { $gte: start, $lte: end }
  });

  const transit = await Flight.aggregate([
    { $match: { origin, departureTime: { $gte: start, $lte: end } } },
    {
      $lookup: {
        from: "flights",
        localField: "destination",
        foreignField: "origin",
        as: "next"
      }
    }
  ]);

  return { direct, transit };
};
