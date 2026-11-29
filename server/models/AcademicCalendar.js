const mongoose = require("mongoose");

const AcademicCalendar = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },

    description: {
        type: String,
    },

    startingDate: {
        type: Date,
        required: true,
    },

    endingDate: {
        type: Date,
        // required: true,
    },

    dateCategory: {
        type: String,
        required: true,
    },

    month: {
        type: Number,
        required: true,
    },
    
},
{
    timestamps: true
})

module.exports = mongoose.model("AcademicCalendar", AcademicCalendar);
