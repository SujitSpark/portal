const AcademicCalendar = require("../models/AcademicCalendar");
const Event = require("../models/Events");

module.exports.createDate = async (req, res) => {
  let response = { success: false, message: "", errMessage: "" };
  try {
    const {
      title,
      description,
      startingDate,
      endingDate,
      dateCategory,
      month,
    } = req.body;
    let CalendarDate = new AcademicCalendar({
      title,
      description,
      startingDate,
      endingDate,
      dateCategory,
      month,
    });

    await CalendarDate.save()
      .then((result) => {
        if (result) {
          response.success = true;
          response.message = "Date saved in DB";
          res.status(201).json(response);
        }
      })
      .catch((err) => {
        response.errMessage = err.message;
        response.message = "Failed to save Date in DB";
        res.status(400).json(response);
      });
  } catch (error) {
    response.errMessage = error.message;
    response.message = "Error occured while creating Date";
    res.status(400).json(response);
  }
};

module.exports.createEventDate = async (req, res) => {
  let response = { success: false, message: "", errMessage: "" };
  try {
    let latest;
    latest = await Event.findOne({}, {}, { sort: { createdAt: -1 } });
    let month = latest.eventDates.startDate.getMonth() + 1;
    eventDate = new AcademicCalendar({
      title: "Event",
      description: latest.name,
      startingDate: latest.eventDates.startDate,
      dateCategory: "Event",
      month: month,
    });

    await eventDate
      .save()
      .then((result) => {
        if (result) {
          response.success = true;
          response.message = "Date saved in DB";
          res.status(201).json(response);
        }
      })
      .catch((err) => {
        response.errMessage = err.message;
        response.message = "Failed to save Date in DB";
        res.status(400).json(response);
      });
  } catch (error) {
    response.errMessage = error.message;
    response.message = "Error occured while creating Date";
    res.status(400).json(response);
  }
};

module.exports.getMonth = async (req, res) => {
  let response = { success: false, message: "", errMessage: "" };
  try {
    const month = req.query.month;
    // const month = 12 ;
    let calendar = await AcademicCalendar.find({ month: month });
    if (calendar) {
      response.success = true;
      response.data = calendar;
      return res.status(200).json(response);
    } else {
      response.message = "Could not get the month , please try again";
      return res.status(400).json(response);
    }
  } catch (error) {
    response.message = error.message;
    return res.status(400).json(response);
  }
};

module.exports.getSingleDate = async (req, res) => {
  const Date = req.query.startDate;
  let response = { success: false };
  try {
    let calendar = await AcademicCalendar.find({ startingDate: Date });

    if (calendar) {
      response.success = true;
      response.data = calendar;
      return res.status(200).json(response);
    } else {
      response.message = "Could not get the data , please try again";
      return res.status(400).json(response);
    }
  } catch (error) {
    response.message = error.message;
    return res.status(400).json(response);
  }
};
