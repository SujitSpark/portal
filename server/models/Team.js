const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema(
  {
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    backcover: {
      type: String,
      default:"https://pnc.siesgst.ac.in/images/team/cover.jpg",
    },
    gallery: [
      {
        type: String,
      },
    ],
    body: {
      type: String,
    },
    currentYear: {
      type: String,
      default: "2021-22",
    },
    socialProfile: {
      facebook: { type: String },
      instagram: { type: String },
      linkedin: { type: String },
    },
    teamMember: [
      {
        year: {
          type: String,
        },
        member: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        position: { type: String },
        displayPosition: {
          type: Number,
          default: 1,
        },
      },
    ],
    slug: {
      type: String,
      required: true,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Team", teamSchema);
