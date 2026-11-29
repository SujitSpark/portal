const mongoose = require("mongoose");

const nonGstainSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      trim: true
    },
    contactNumber: {
      type: String,
      maxlength: 10,
      minlength: 10,
      required: true,
      trim: true
    },
    college: {
      type: String,
      required: true,
      trim: true
    },
  },

  {
    timestamps: true,
  }
);

module.exports = mongoose.model("NonGstian", nonGstainSchema);
