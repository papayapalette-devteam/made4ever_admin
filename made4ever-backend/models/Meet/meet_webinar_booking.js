const mongoose = require("mongoose");

const MeetWebinarBookingSchema = new mongoose.Schema(
  {
    webinar: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MeetGroupWebinar",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MeetUser",
      required: true,
    },
    fee: { type: Number, default: 1500 },
    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid"],
      default: "Pending",
    },
    transactionId: { type: String, default: "" },
  },
  { timestamps: true }
);

MeetWebinarBookingSchema.index({ webinar: 1, user: 1 }, { unique: true });

module.exports = mongoose.model("MeetWebinarBooking", MeetWebinarBookingSchema);
