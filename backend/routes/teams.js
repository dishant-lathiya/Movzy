const express = require("express");
const router = express.Router();
const Team = require("../models/teams");

// Create a team member
router.post("/", async (req, res) => {
  try {
    const { name, role, image, delay } = req.body;
    const newMember = new Team({ name, role, image, delay });
    await newMember.save();
    res.status(201).json(newMember);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all team members
router.get("/", async (req, res) => {
  try {
    const members = await Team.find().sort({ createdAt: 1 });
    res.status(200).json(members);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update a team member
router.put("/:id", async (req, res) => {
  try {
    const { name, role, image, delay } = req.body;
    const updatedMember = await Team.findByIdAndUpdate(
      req.params.id,
      { name, role, image, delay },
      { new: true }
    );
    if (!updatedMember) return res.status(404).json({ error: "Team member not found" });
    res.status(200).json(updatedMember);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete a team member
router.delete("/:id", async (req, res) => {
  try {
    const deletedMember = await Team.findByIdAndDelete(req.params.id);
    if (!deletedMember) return res.status(404).json({ error: "Team member not found" });
    res.status(200).json({ message: "Team member deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
