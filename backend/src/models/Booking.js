import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    ref_id: String,
    origin: String,
    destination: String,
    pieces: Number,
    weight_kg: Number,
    status: String,

    // 🔥 ADD THIS
    flight_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Flight",
    },

    timeline: [
      {
        event: String,
        location: String,
        time: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
