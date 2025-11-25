const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

// POST /api/bookings
router.post("/", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.json({ success: true, bookingId: booking._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/bookings
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().populate("carId");
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
