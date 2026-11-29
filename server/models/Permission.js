const mongoose = require("mongoose");
const { permissionRoles } = require("../constant");

const PermissionSchema = new mongoose.Schema(
  {
    requestedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    teamSlug: {
      type: String,
      required: true,
    },

    teamName: {
      type: String,
      required: true,
      trim: true,
    },

    resourceType: {
      type: String,
      enum: ["auditorium", "seminar-hall", "classroom", "lab"],
      required: true,
    },

    venue: {
      type: String,
      trim: true,
    },

    eventName: {
      type: String,
      required: true,
      trim: true,
    },

    purpose: {
      type: String,
      required: true,
    },

    dateRequestedFor: {
      type: Date,
      required: true,
    },

    startTime: {
      type: String,
      required: true,
    },

    endTime: {
      type: String,
      required: true,
    },

    currentStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    currentStage: {
      type: String,
      enum: ["stage1", "stage2", "stage3", "stage4", "completed"],
      default: "stage1",
    },

    // Stores history of approvals/rejections
    approvalHistory: [
      {
        stage: {
          type: String,
          enum: ["stage1", "stage2", "stage3", "stage4"],
        },
        action: {
          type: String,
          enum: ["approved", "rejected"],
        },
        remarks: {
          type: String,
        },
        doneBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Permission", PermissionSchema);
