const mongoose = require("mongoose");
const constant = require("../constant");

const eventsSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      // required: true,
    },
    image: {
      type: String,
      required: true,
    },
    body: {
      type: String,
      required: true,
      min: 75,
    },
    report: {
      type: String,
    },
    registrationLink: {
      type: String,
    },
    eventDates: {
      startDate: {
        type: Date,
        required: true,
      },
      endDate: {
        type: Date,
      },
    },
    winner: [
      {
        rank: {
          type: String,
        },
        name: {
          type: String,
        },
        displayPosition: {
          type: Number,
          // default: 1
        },
        isGstian: {
          type: Boolean,
          // default: true
        },
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
      },
    ],
    organiser: [
      {
        position: {
          type: String,
          required: true,
        },
        contactNumber: {
          type: Number,
          required: true,
        },
        displayPosition: {
          type: Number,
          // default: 1
        },
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
      },
    ],
    isOpenForAll: {
      type: Boolean,
      default: false,
    },
    isGroupEvent: {
      type: Boolean,
      default: false,
    },
    numberOfParticipant:{
      type:Number,
      default: 1
    },
    fest: {
      type: String,
      // required: true,
      enum: constant.fests,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    fee: {
      type: String,
    },
    location: {
      type: String,
    },
    reportStatus: {
      type: String,
      default: "Unapproved",
      enum: ["Approved", "Unapproved", "Rejected"],
    },
    reportRejection: {
      rejectedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
      reason: {
        type: String,
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Events", eventsSchema);
