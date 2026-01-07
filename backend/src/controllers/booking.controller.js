import Booking from "../models/Booking.js";
import generateRefId from "../utils/generateRefId.js";

/* =======================
   CREATE BOOKING
======================= */
export const createBooking = async (req, res) => {
  try {
    const ref_id = generateRefId();

    const booking = await Booking.create({
      ref_id,
      user: req.user?._id,
      origin: req.body.origin,
      destination: req.body.destination,

      flight_id: req.body.flight_id, // ✅ IMPORTANT

      status: "BOOKED",
      timeline: [
        {
          event: "BOOKED",
          location: req.body.origin,
          time: new Date(),
        },
      ],
    });

    res.status(201).json(booking);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Booking failed" });
  }
};


/* =======================
   GET BOOKING HISTORY
======================= */
export const getBooking = async (req, res) => {
  const booking = await Booking.findOne({ ref_id: req.params.ref_id });
  if (!booking)
    return res.status(404).json({ message: "Not found" });

  res.json(booking);
};

/* =======================
   DEPART
======================= */
export const departBooking = async (req, res) => {
  const booking = await Booking.findOne({ ref_id: req.params.ref_id });

  if (!booking || booking.status !== "BOOKED")
    return res.status(409).json({ message: "Invalid state" });

  // 🔐 SAFETY CHECK
  if (!booking.timeline) booking.timeline = [];

  booking.status = "DEPARTED";
  booking.timeline.push({
    event: "DEPARTED",
    location: booking.origin,
    time: new Date(),
  });

  await booking.save();
  res.json(booking);
};


/* =======================
   ARRIVE
======================= */
export const arriveBooking = async (req, res) => {
  const booking = await Booking.findOne({ ref_id: req.params.ref_id });

  if (!booking || booking.status !== "DEPARTED")
    return res.status(409).json({ message: "Invalid state" });

  if (!booking.timeline) booking.timeline = [];

  booking.status = "ARRIVED";
  booking.timeline.push({
    event: "ARRIVED",
    location: booking.destination,
    time: new Date(),
  });

  await booking.save();
  res.json(booking);
};


/* =======================
   DELIVER
======================= */
export const deliverBooking = async (req, res) => {
  const booking = await Booking.findOne({ ref_id: req.params.ref_id });

  if (!booking || booking.status !== "ARRIVED")
    return res.status(409).json({ message: "Invalid state" });

  if (!booking.timeline) booking.timeline = [];

  booking.status = "DELIVERED";
  booking.timeline.push({
    event: "DELIVERED",
    location: booking.destination,
    time: new Date(),
  });

  await booking.save();
  res.json(booking);
};

/* =======================
   CANCEL
======================= */
export const cancelBooking = async (req, res) => {
  const booking = await Booking.findOneAndUpdate(
    {
      ref_id: req.params.ref_id,
      status: { $in: ["BOOKED", "DEPARTED"] },
    },
    {
      $set: { status: "CANCELLED" },
      $push: { timeline: { event: "CANCELLED" } },
    },
    { new: true }
  );

  if (!booking)
    return res.status(400).json({ message: "Cannot cancel" });

  res.json(booking);
};


export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate({
        path: "flight_id",
        select:
          "flight_number airline departure_time arrival_time origin destination",
      })
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    console.error("Get all bookings error:", err);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};


