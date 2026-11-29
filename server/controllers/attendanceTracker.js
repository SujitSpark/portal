const AttendanceTracker = require("../models/AttendanceTracker");
const User = require("../models/User");
const slugify = require("slugify");
const { nanoid } = require("nanoid");
const ObjectId = require("mongoose").Types.ObjectId;

module.exports.createSubject = async (req, res) => {
  let response = {
    success: false,
    message: "",
    errMessage: "",
  };
  try {
    const userId = req.user.userId;
    let randomString = nanoid(5);
    const { subjectName, totalClasses, attendedClasses } = req.body;
    let studentAttendance = new AttendanceTracker({
      createdBy: userId,
      subjectName,
      totalClasses,
      attendedClasses,
      missedClasses: totalClasses - attendedClasses,
      slug: randomString + "-" + slugify(subjectName, { lower: true }),
      undoClick: false,
    });

    await studentAttendance
      .save()
      .then((result) => {
        if (result) {
          response.success = true;
          response.message = "Attendance data saved in DB";
          res.status(201).json(response);
        }
      })
      .catch((err) => {
        response.errMessage = err.message;
        response.message = "Failed to save Attendance Data in DB";
        res.status(400).json(response);
      });
  } catch (error) {
    response.errMessage = error.message;
    response.message = "Error occured while creating a subject";
    res.status(400).json(response);
  }
};

module.exports.getSubject = async (req, res) => {
  let response = {
    success: false,
    message: "",
    errMessage: "",
  };
  const userId = req.user.userId;
  await AttendanceTracker.find({ createdBy: userId })
    .sort({ createdAt: -1 })
    .then((result) => {
      if (result) {
        response.success = true;
        response.message = "Subject Data is fetched";
        response.data = result;
        res.status(200).json(response);
      }
    })
    .catch((err) => {
      response.message = "Failed to fetch Subject Data";
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};

module.exports.updateSubject = async (req, res) => {
  let response = {
    success: false,
    message: "",
    errMessage: "",
  };
  const {
    subjectName,
    totalClasses,
    attendedClasses,
    missedClasses,
    undoClick,
  } = req.body;
  const { slug } = req.params;
  let randomString = nanoid(5);
  if (subjectName && totalClasses && attendedClasses) {
    await AttendanceTracker.findOneAndUpdate(
      { slug: slug },
      {
        $set: {
          subjectName,
          totalClasses,
          attendedClasses,
          missedClasses: totalClasses - attendedClasses,
          slug: randomString + "-" + slugify(subjectName, { lower: true }),
        },
      },
      { new: true }
    )
      .then((result) => {
        if (result) {
          response.success = true;
          response.message = "Attendance data saved in DB";
          res.status(201).json(response);
        }
      })
      .catch((error) => {
        response.errMessage = error.message;
        response.message = "update failed";
        res.status(400).json(response);
      });
  } else if (attendedClasses) {
    await AttendanceTracker.findOneAndUpdate(
      { slug: slug },
      {
        $inc: {
          attendedClasses: 1,
          totalClasses: 1,
        },
        $set: {
          updatedData: "attendedClasses",
        },
      },
      { new: true }
    )
      .then((result) => {
        if (result) {
          response.success = true;
          response.message = "Attendance data saved in DB";
          res.status(201).json(response);
        }
      })
      .catch((error) => {
        response.errMessage = error.message;
        response.message = "update failed";
        res.status(400).json(response);
      });
  } else if (missedClasses) {
    await AttendanceTracker.findOneAndUpdate(
      { slug: slug },
      {
        $inc: {
          missedClasses: 1,
          totalClasses: 1,
        },
        $set: {
          updatedData: "missedClasses",
        },
      },
      { new: true }
    )
      .then((result) => {
        if (result) {
          response.success = true;
          response.message = "Attendance data saved in DB";
          res.status(201).json(response);
        }
      })
      .catch((error) => {
        response.errMessage = error.message;
        response.message = "update failed";
        res.status(400).json(response);
      });
  } else if (undoClick) {
    let UpdatedData = await AttendanceTracker.findOne({ slug: slug });
    if (UpdatedData.updatedData == "attendedClasses") {
      await AttendanceTracker.findOneAndUpdate(
        { slug: slug },
        {
          $set: {
            undoClick,
          },
          $inc: {
            attendedClasses: -1,
            totalClasses: -1,
          },
        },
        { new: true }
      )
        .then((result) => {
          if (result) {
            response.success = true;
            response.message = "Attendance data saved in DB";
            res.status(201).json(response);
          }
        })
        .catch((error) => {
          response.errMessage = error.message;
          response.message = "update failed";
          res.status(400).json(response);
        });
    }
    else if (UpdatedData.updatedData == "missedClasses") {
      await AttendanceTracker.findOneAndUpdate(
        { slug: slug },
        {
          $set: {
            undoClick,
          },
          $inc: {
            missedClasses: -1,
            totalClasses: -1,
          },
        },
        { new: true }
      )
        .then((result) => {
          if (result) {
            response.success = true;
            response.message = "Attendance data saved in DB";
            res.status(201).json(response);
          }
        })
        .catch((error) => {
          response.errMessage = error.message;
          response.message = "update failed";
          res.status(400).json(response);
        });
    }
    else if (!UpdatedData.updatedData) {
      console.log("undo button clicked without updating")
      await AttendanceTracker.findOneAndUpdate(
        { slug: slug },
        {
          $inc: {
            totalClasses: 0
          }
        },
        { new: true }
      )
        .then((result) => {
          if (result) {
            response.success = true;
            response.message = "Attendance data saved in DB";
            res.status(201).json(response);
          }
        })
        .catch((error) => {
          response.errMessage = error.message;
          response.message = "update failed";
          res.status(400).json(response);
        });
    }
  }
};

module.exports.deleteSubject = async (req, res) => {
  let response = {
    success: false,
    message: "",
    errMessage: "",
  };
  const { slug } = req.params;
  await AttendanceTracker.findOneAndDelete({ slug: slug })
    .then((result) => {
      if (result) {
        console.log("result", result);
        response.success = true;
        response.message = "Subject deleted successfully";
        res.status(200).json(response);
      }
    })
    .catch((err) => {
      response.message = "Subject didn't get deleted";
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};
