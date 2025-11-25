require('dotenv').config();
const mongoose = require("mongoose");
const Car = require("../models/Car");

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/car_rental";

const cars = [
  {
    name: "Toyota Camry",
    description: "Comfortable sedan, 5 seats, great fuel economy.",
    image: "/images/hero.jpg", // local hero image (we will copy)
    pricePerDay: 70,
    modelYear: 2021,
    seats: 5,
    availability: "Available"
  },
  {
    name: "Honda CR-V",
    description: "Spacious SUV, 5 seats, perfect for family trips.",
    image: "https://images.unsplash.com/photo-1603470714601-1ecb6f6315b4?auto=format&fit=crop&w=800&q=60",
    pricePerDay: 90,
    modelYear: 2022,
    seats: 5,
    availability: "Available"
  },
  {
    name: "Convertible Sport",
    description: "Stylish convertible for weekend drives.",
    image: "https://images.unsplash.com/photo-1616573447023-3d0d56e95c58?auto=format&fit=crop&w=800&q=60",
    pricePerDay: 130,
    modelYear: 2020,
    seats: 2,
    availability: "Unavailable"
  }
];

mongoose.connect(MONGO_URI).then(async () => {
  console.log("Connected to DB. Seeding...");
  await Car.deleteMany({});
  await Car.insertMany(cars);
  console.log("Seeded cars.");
  mongoose.disconnect();
}).catch((err) => {
  console.error("Seed error:", err);
});
