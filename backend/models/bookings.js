// models/Booking.js
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  movingFrom: { type: String, required: true },
  movingTo: { type: String, required: true },
  date: { type: Date, required: true },
  moveSize: { 
    size: { type: String, required: true },
    price: { type: Number, required: true }
  },
  truckType: { 
    type: { type: String, required: true },
    price: { type: Number, required: true }
  },
  distance: { type: Number, required: true },
  services: {
    packing: Boolean,
    storage: Boolean,
    insurance: Boolean,
    cleaning: Boolean
  },
  selectedService: { type: String },
  subtotal: { type: Number, required: true },
  tax: { type: Number, required: true },
  total: { type: Number, required: true },
  bookingId: { type: String, required: true, unique: true },
  status: { type: String, default: "Confirmed" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("bookings", bookingSchema);