const mongoose = require("mongoose");
const constant = require("../constant");

const Alumni = new mongoose.Schema({
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User",
  },
  domains: [
    {
      type: String,
      enum: constant.domain,
      required: true
    },
  ],
  branch: {
    type: String,
    enum: constant.branch,
    required: true,
  },
  socialProfile: {
    github: {
      type: String,
    },
    linkedin: {
      type: String,
    },
  },
  employmentType: {
    type: String,
    enum: constant.employmentType,
    required: false,
  },
  companyName: {
    type: String,
  },
  college: {
    type: String,
  },
  postGradYear: {
    type: String,
  },
  course: {
    type: String,
  },
  designation: {
    type: String,
  },
  qualification: {
    type: String,
    required: true,
  },
  passOutYear: {
    type: String,
    required: true,
  },
  slug: {
    type: String,
    unique: true,
    required: true,
    trim: true
  },
  // contactNumber: {
  //   type: String,
  //   maxlength: 10,
  //   minlength: 10,
  //   trim: true
  // },
  prn: {
    type: String,
    maxlength: 9,
    trim: true
  },
  body: {
    type: String,
  }
}
);

module.exports = mongoose.model("Alumni", Alumni);
