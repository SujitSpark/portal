const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
    {
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            // required: true,
          },
            
        subjectName: {
            type: String,
            required: true
        },

        totalClasses: {
            type: Number,
            required: true
        },
        
        attendedClasses: {
            type: Number,
            required: true
        },
        missedClasses: {
            type: Number
        },        
        slug: {
            type: String,
            unique: true,
          },

        updatedData: {
            type: String
        },

        undoClick: {
            type: Boolean
        }
    },
    
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("AttendanceTracker", attendanceSchema);