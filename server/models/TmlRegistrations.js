const mongoose = require("mongoose");

const TmlRegistrationSchema = new mongoose.Schema(
  {
    role: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: "roleModel",
    },
    roleModel: {
      type: String,
      default: "Student",
      enum: ["Student", "NonGstian"],
    },
    isApprove: {
      type: String,
      default: "Unapproved",
      enum: ["Approved", "Unapproved"],
    },
    paidAmount: {
      type: Number,
      // required: true,
      default: 0,
    },
    paymentStatus: {
      type: String,
      enum: ["Pending", "Processing", "Paid"],
      default: "Pending",
    },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Events",
    },
    playedStatus: {
      type: String,
      enum: ["Not Played", "Round 1", "Round 2", "Round 3"],
      default: "Not Played",
    },
    teamId: {
      type: mongoose.Schema.Types.ObjectId,
    },
    teamLeader: {
      type: Boolean,
      default: true,
    }
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("TmlRegistration", TmlRegistrationSchema);
