const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/users");
const router = express.Router();
const crypto = require("crypto");


// Register Route
router.post("/register", async (req, res) => {
  try {
    const { fullName, email, phone, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = new User({
      fullName,
      email,
      phone,
      password: hashedPassword
    });

    await newUser.save();

    // Response ma DB mathi fullName return karie
    res.status(201).json({
      message: "User registered successfully",
      userId: newUser._id,
      fullName: newUser.fullName,
      email: newUser.email,
      token: "" // Future ma JWT add karvo hoy to ahi
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// Login Route
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check user exists
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // Response ma DB mathi fullName return karie
    res.json({
      message: "Login successful",
      userId: user._id,
      fullName: user.fullName,
      email: user.email,
      token: "" // Future ma JWT add karvo hoy to ahi
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// Validate active user session (for auto-logout if admin deletes user)
router.post("/validate-session", async (req, res) => {
  try {
    const { userId, email, fullName } = req.body || {};

    if (!userId && !email && !fullName) {
      return res.status(400).json({ valid: false, message: "User identifier is required" });
    }

    let user = null;

    if (userId) {
      user = await User.findById(userId);
    } else if (email) {
      user = await User.findOne({ email });
    } else {
      user = await User.findOne({ fullName });
    }

    if (!user) {
      return res.status(404).json({ valid: false, message: "User account not found" });
    }

    if (email && user.email !== email) {
      return res.status(401).json({ valid: false, message: "Session user mismatch" });
    }

    res.json({
      valid: true,
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({ valid: false, message: "Server error" });
  }
});


// Forgot Password Route
router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const token = crypto.randomBytes(20).toString("hex");

    // **Optional**: token DB ma save karo with expiry
    user.resetToken = token;
    user.resetTokenExpiry = Date.now() + 15 * 60 * 1000; // 15 min
    await user.save();

    res.json({ message: "Token generated", token });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Reset Password Route
router.post("/reset-password", async (req, res) => {
  try {
    const { token, newPassword } = req.body;
    const user = await User.findOne({
      resetToken: token,
      resetTokenExpiry: { $gt: Date.now() }
    });
    if (!user) return res.status(400).json({ message: "Invalid or expired token" });

    const hashed = await bcrypt.hash(newPassword, 10);
    user.password = hashed;
    user.resetToken = undefined;
    user.resetTokenExpiry = undefined;
    await user.save();

    res.json({ message: "Password reset successful" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ── User Profile CRUD ──────────────────────────────────────────────────────────

// GET /profile/:id  – fetch own profile
router.get("/profile/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password -resetToken -resetTokenExpiry");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /profile/:id  – update own profile (name, phone, email, optionally password)
router.put("/profile/:id", async (req, res) => {
  try {
    const { fullName, phone, email, newPassword } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Check email uniqueness if email is being changed
    if (email && email !== user.email) {
      const existing = await User.findOne({ email });
      if (existing) return res.status(400).json({ message: "Email already in use by another account" });
      user.email = email;
    }

    if (fullName) user.fullName = fullName;
    if (phone) user.phone = phone;

    let credentialsChanged = false;
    if (newPassword && newPassword.length >= 6) {
      user.password = await bcrypt.hash(newPassword, 10);
      credentialsChanged = true;
    }
    if (email && email !== user.email) credentialsChanged = true;

    await user.save();
    res.json({
      message: "Profile updated successfully",
      credentialsChanged,
      user: { _id: user._id, fullName: user.fullName, email: user.email, phone: user.phone }
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /profile/:id  – delete own account
router.delete("/profile/:id", async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "User not found" });
    res.json({ message: "Account deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

