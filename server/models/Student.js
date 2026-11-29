const mongoose = require("mongoose");
const constant = require("../constant");

const studentSchema = new mongoose.Schema(
  {
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    gender: {
      type: String, 
      enum: constant.gender,
      required: true,
    },
    prn: {
      type: String,
      required: true,
      maxlength: 9,
      minlength: 8,
      trim: true
    },
    branch: {
      type: String,
      required: true,
      enum: constant.branch,
    },
    year: {
      type: String,
      required: true,
      enum: constant.year,
    },
    body: {
      type: String,
    },
    dob: {
      type: Date,
      required: true,
      trim: true
    },
    contactNumber: {
      type: String,
      maxlength: 10,
      minlength: 10,
      trim: true
    },
    socialProfile: {
      github: {
        type: String,
      },
      linkedin: {
        type: String,
      },
    },
    winner: [
      {
        rank: {
          type: String,
        },
        event: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Events",
        },
      },
    ],
    accomplishments: [
      {
        heading: { type: String, required: true },
        detail: { type: String },
      },
    ],
    teams: [
      {
        teamName: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        position: {
          type: String,
        },
        year: { type: String },
      },
    ],
    skills: [
      {
        type: String,
      },
    ],
    slug: {
      type: String,
      unique: true,
      required: true,
      trim: true
    },
    tmlEventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Events",
    },
    currentPosition: {
      type: String,
    }
  },

  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Student", studentSchema);
