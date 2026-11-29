const mongoose = require("mongoose");

const developerSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    position: {
      type: String,
      required: true,
      enum: [
        "Sr. Web Developer",
        "Jr. Web Developer",
        "Sr. UI/UX Designer",
        "Jr. UI/UX Designer",
        "Sr. App Developer",
        "Jr. App Developer",
      ],
    }, 
    year: {
      type: String,
      required: true,
    }
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Developer", developerSchema);
