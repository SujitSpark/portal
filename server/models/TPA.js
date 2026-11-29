const mongoose = require("mongoose");

const thirdPartyApps = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    secret: {
      type: String,
      required: true,
    },
    logo: {
      type: String,
      required: true,
      default: "/favicon.ico",
    },
    type: {
      type: String,
      required: true,
      enum: ["web", "android", "others"],
    },
    redirectURL: {
      type: String,
      required: true,
    },
    scope: {
      type: String,
      enum: ["email", "profile", "all"],
      default: "email",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("TPA", thirdPartyApps);
