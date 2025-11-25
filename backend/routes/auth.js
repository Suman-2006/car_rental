const express = require("express");
const router = express.Router();
const User = require("../models/User");

// register (demo)
router.post("/register", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.json({ success: true });
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// login (demo)
router.post("/login", async (req, res) => {
  res.json({ success: true, token: "demo-token" });
});

module.exports = router;
