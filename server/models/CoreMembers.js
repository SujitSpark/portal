const mongoose = require("mongoose");

const CoreSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    position: {
      type: String,
      required: true,
    },
    year: {
      type: String,
      required: true,
    },
    displayPosition: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("CoreMembers", CoreSchema);
