// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/car_rental";
mongoose.set("strictQuery", false);

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => {
    console.error("MongoDB connection error:", err);
  });

// Example model
const bookingSchema = new mongoose.Schema({
  carId: { type: Number, required: true }, // or ObjectId if you prefer
  carName: String,
  userName: { type: String, required: true },
  userEmail: String,
  userPhone: String,
  fromDate: Date,
  toDate: Date,
  totalAmount: Number,
  paymentMethod: String,
  createdAt: { type: Date, default: Date.now }
});
const Booking = mongoose.model("Booking", bookingSchema);

// app.post("/api/bookings", async (req, res) => {
//   try {
//     console.log("POST /api/bookings body:", req.body);
//     const booking = new Booking(req.body);
//     await booking.save();
//     res.status(201).json({ message: "Booking saved", booking });
//   } catch (err) {
//     console.error("Error saving booking:", err);
//     res.status(400).json({ error: err.message });
//   }
// });

app.post("/api/bookings", async (req, res) => {
  try {
    console.log("POST /api/bookings body:", req.body);

    const booking = new Booking(req.body);

    await booking.save();   // <--- if this fails, catch will show error

    console.log("Booking saved:", booking._id); // success log

    res.status(201).json({ message: "Booking saved", booking });
  } catch (err) {
    console.error("Error saving booking:", err); // <--- this is what you need
    res.status(400).json({ error: err.message });
  }
});


app.get("/api/bookings", async (req, res) => {
  const list = await Booking.find().sort({ createdAt: -1 }).limit(50);
  res.json(list);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
