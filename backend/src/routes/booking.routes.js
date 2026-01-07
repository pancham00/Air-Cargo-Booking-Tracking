import express from "express";
import {
  createBooking,
  getBooking,
  departBooking,
  arriveBooking,
  deliverBooking,
  cancelBooking,
  getAllBookings
} from "../controllers/booking.controller.js";
import adminOnly from "../middlewares/adminOnly.js"
import adminAuth from "../middlewares/adminAuth.js";

const router = express.Router();

router.post("/", createBooking);
router.get("/:ref_id", getBooking);

router.patch("/:ref_id/depart", adminOnly, departBooking);
router.patch("/:ref_id/arrive", adminOnly, arriveBooking);
router.patch("/:ref_id/deliver", adminOnly, deliverBooking);
router.patch("/:ref_id/cancel", adminOnly, cancelBooking);

router.get("/admin/all", adminAuth, getAllBookings);



export default router;
