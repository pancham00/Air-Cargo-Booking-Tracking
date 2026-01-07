import express from "express";
import cors from "cors";

import bookingRoutes from "./routes/booking.routes.js";
import routeRoutes from "./routes/route.routes.js";


const app = express();

app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Air Cargo Backend Running");
});

// api routes
app.use("/api/bookings", bookingRoutes);
app.use("/api/routes", routeRoutes);

export default app;
