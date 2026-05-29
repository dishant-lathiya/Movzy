const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    image: { type: String, required: true },
    delay: { type: Number, default: 0.2 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("teams", teamSchema);
