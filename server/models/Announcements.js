const mongoose = require("mongoose");
const constant = require("../constant");

const announcementSchema = new mongoose.Schema(
  {
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    body: {
      type: String,
      required: true,
    },
    image: {
      type: String,
    },
    branch: [
      {
        type: String,
        default: "ALL",
        enum: constant.branch,
      },
    ],
    year: [
      {
        type: String,
        default: "ALL",
        enum: constant.year,
      },
    ],
    link: {
      type: String,
    },
    slug: {
      type: String,
      unique: true,
      required: true,
    },
    isInternship: {
      type: Boolean,
    },
    // oneLiner: {
    //   type: String,
    //   required: true,
    // },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Announcement", announcementSchema);
