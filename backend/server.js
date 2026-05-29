const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

// ✅ Routes
const authRoutes = require("./routes/auth");
const contactRoutes = require("./routes/contact");
const bookingRoutes = require("./routes/bookings");
const dashboardRoutes = require("./routes/dashboardroutes");
const adminRoutes = require("./routes/adminroutes");
const teamRoutes = require("./routes/teams");

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/movzy")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("❌ MongoDB error:", err.message));

// ✅ Use Routes
app.use("/api/auth", authRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/dashboardroutes", dashboardRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/teams", teamRoutes);
// ✅ Default route
app.get("/", (req, res) => {
  res.send("Movzy Backend is Running 🚀");
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
