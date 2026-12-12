const mongoose = require("mongoose");

const MeetGroupWebinarSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    scheduleText: { type: String, default: "Weekly • 7:00 PM IST" },
    date: { type: String, default: "" },
    maxSeats: { type: Number, default: 50 },
    fee: { type: Number, default: 1500 },
    webinarLink: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

MeetGroupWebinarSchema.index({ isActive: 1, createdAt: -1 });

module.exports = mongoose.model("MeetGroupWebinar", MeetGroupWebinarSchema);
