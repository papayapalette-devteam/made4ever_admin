const mongoose = require("mongoose");

const MeetContactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    topic: { type: String, default: "General Question" },
    message: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["New", "In Progress", "Resolved"],
      default: "New",
    },
  },
  { timestamps: true }
);

MeetContactSchema.index({ createdAt: -1 });

module.exports = mongoose.model("MeetContact", MeetContactSchema);
