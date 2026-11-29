const mongoose = require("mongoose");
const constant = require("../constant");

const RailwaySchema = new mongoose.Schema(
  {
    line: {
      type: String,
      required: true,
      enum: constant.line,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    previousConcessionId: {
      type: String,
      default: null,
      trim: true,
    },
    to: {
      type: String,
      required: true,
      enum: ["Nerul"],
    },

    from: {
      type: String,
      required: true,
      enum: constant.stations,
    },
    journeyClass: {
      type: String,
      required: true,
      enum: constant.class,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    period: {
      type: String,
      required: true,
      default: "Quarterly",
    },
    status: {
      type: String,
      default: "Pending",
      enum: constant.status,
    },
    formNumber: {
      type: String,
    },
    applicant: {
      name: {
        type: String,
        required: true,
        trim: true,
      },
      branch: {
        type: String,
        required: true,
        enum: constant.branch,
      },
      dob: {
        type: Date,
        required: true,
        trim: true,
      },
      year: {
        type: String,
        required: true,
        enum: constant.year,
      },
      prn: {
        type: String,
        required: true,
        maxlength: 9,
        minlength: 8,
        trim: true,
      },
      gender : {
        type: String,
        required: true
      }
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("RailwayConcession", RailwaySchema);
