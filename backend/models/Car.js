const mongoose = require("mongoose");

const CarSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  image: String,
  pricePerDay: Number,
  modelYear: Number,
  seats: Number,
  availability: { type: String, enum: ["Available", "Unavailable"], default: "Available" }
}, { timestamps: true });

module.exports = mongoose.model("Car", CarSchema);
