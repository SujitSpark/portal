const mongoose = require("mongoose");
const constant = require("../constant");

const NotesSchema = new mongoose.Schema(
  {
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    semester: {
      type: String,
      required: true,
      enum: constant.semester,
    },
    branch: {
      type: String,
      required: true,
      enum: constant.branch,
    },
    subject: {
      type: String,
      required: true,
      enum: constant.subject,
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    link: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Note", NotesSchema);
