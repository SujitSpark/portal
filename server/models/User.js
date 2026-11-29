const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    }, 
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    profile: {
      type: String,
    },
    role: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: "roleModel",
    },
    roleModel: {
      type: String,
      default: "Student",
      enum: ["Student", "Team", "Railway", "Council", "Developer" , "RegDesk", "Alumni", "AlumniAdmin", "Faculty1", "Faculty2", "Faculty3", "Faculty4"], 
    },
    isEventHead: {
      type: Boolean,
      default: false,
    }
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);
