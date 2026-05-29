const express = require("express");
const router = express.Router();
const Booking = require("../models/bookings");
const Contact = require("../models/contacts");
const User = require("../models/users");

// Dashboard counts API
router.get("/counts", async (req, res) => {
  try {
    const bookingCount = await Booking.countDocuments();
    const contactCount = await Contact.countDocuments();
    const userCount = await User.countDocuments();

    res.json({
      bookings: bookingCount,
      contacts: contactCount,
      users: userCount
    });
  } catch (err) {
    console.error("Error in counts route:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
