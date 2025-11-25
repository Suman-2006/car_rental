const express = require("express");
const router = express.Router();
const Car = require("../models/Car");

// GET /api/cars
router.get("/", async (req, res) => {
  try {
    const cars = await Car.find().sort({ createdAt: -1 });
    res.json(cars);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET /api/cars/:id
router.get("/:id", async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ error: "Not found" });
    res.json(car);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// POST /api/cars  (admin/demo)
router.post("/", async (req, res) => {
  try {
    const car = new Car(req.body);
    await car.save();
    res.json(car);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

module.exports = router;
