const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: {
      type: String,
      unique: true,
      required: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ["teacher", "student"], default: "student" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", userSchema);
