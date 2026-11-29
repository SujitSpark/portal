const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    type: {
      type: String,
    },
    
    createdFor: [
      {
        type: String,
        // default : 'ALL'
      },
    ],
    
    seenId: [
      {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User",
      },
    ],

    notificationId: {
      type: String,
    },

    concessionStatus: {
      type : String
    }
    
  },

  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Notifications", notificationSchema);
