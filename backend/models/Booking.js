const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
  carId: { type: mongoose.Schema.Types.ObjectId, ref: "Car", required: true },
  name: String,
  email: String,
  phone: String,
  fromDate: Date,
  toDate: Date,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Booking", BookingSchema);
