import Booking from "../models/Booking.js";
import { BOOKING_STATUS } from "../constants/bookingStatus.js";
import { generateRefId } from "../utils/generateRefId.js";

export const createBooking = async (data) => {
  return Booking.create({
    ...data,
    ref_id: generateRefId(),
    status: BOOKING_STATUS.BOOKED,
    timeline: [{ type: "BOOKED", location: data.origin, time: new Date() }]
  });
};

export const updateStatus = async (ref_id, status, location) => {
  return Booking.findOneAndUpdate(
    { ref_id },
    {
      status,
      $push: { timeline: { type: status, location, time: new Date() } }
    },
    { new: true }
  );
};

export const getBooking = async (ref_id) => {
  return Booking.findOne({ ref_id });
};
