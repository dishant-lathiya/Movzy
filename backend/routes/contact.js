const express = require("express");
const Contact = require("../models/contacts");
const router = express.Router();

// Submit contact form
router.post("/submit", async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // Simple validation
    if (!name || !email || !phone || !subject || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newContact = new Contact({ name, email, phone, subject, message });
    await newContact.save();

    res.status(201).json({ message: "Message sent successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

module.exports = router;
