const mongoose = require("mongoose");

const MeetMatchRequestSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MeetUser",
      required: true,
    },
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MeetUser",
      required: true,
    },
    matchPercentage: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["Pending", "Accepted", "Rejected"],
      default: "Pending",
    },
    webinarRoomId: { type: String, default: "" },
    webinarLink: { type: String, default: "" },
    scheduledAt: { type: String, default: "" },
    senderPaymentStatus: {
      type: String,
      enum: ["Pending", "Paid"],
      default: "Pending",
    },
    receiverPaymentStatus: {
      type: String,
      enum: ["Pending", "Paid"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

MeetMatchRequestSchema.index({ sender: 1, receiver: 1 }, { unique: true });

module.exports = mongoose.model("MeetMatchRequest", MeetMatchRequestSchema);
