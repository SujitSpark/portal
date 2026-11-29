const { nanoid } = require("nanoid");
let path = require("path");
const fs = require("fs");
const slugify = require("slugify");
const Event = require("../models/Events");
const User = require("../models/User");
const Student = require("../models/Student");
const constant = require("../constant");
const createDOMPurify = require("dompurify");
const { JSDOM } = require("jsdom");
const DOMPurify = createDOMPurify(new JSDOM("").window);

//Create Event
module.exports.eventCreate = async (req, res) => {
  const _id = req.user.userId;
  let randomString = nanoid(5);
  let checkOrganiser = true,
    index;
  let response = { success: false, message: "" };
  const {
    name,
    body,
    startDate,
    endDate,
    registrationLink,
    organisers,
    isOpenForAll,
  } = req.body;
  let organiser = JSON.parse(organisers);

  const validate = (url) => {
    let pattern =
      /(ftp|http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-\/]))?/;
    return pattern.test(url);
  };

  if (!name) {
    response.message = "Please provide a name to the event";
    fs.unlinkSync(req.file.path);
    return res.status(400).json(response);
  } else if (!body && body.length < 70) {
    fs.unlinkSync(req.file.path);
    response.message =
      "Please provide a description to the event and add some more lines";
    return res.status(400).json(response);
  } else if (!startDate) {
    fs.unlinkSync(req.file.path);
    response.message = "Please provide a start date to the event";
    return res.status(400).json(response);
  } else if (endDate < startDate) {
    fs.unlinkSync(req.file.path);
    response.message = "Please enter correct end date";
    return res.status(400).json(response);
  } else if (!req.file) {
    response.message = "Please upload the image";
    return res.status(400).json(response);
  } else if (registrationLink) {
    if (!validate(registrationLink)) {
      fs.unlinkSync(req.file.path);
      response.message = "Please enter a valid link";
      return res.status(400).json(response);
    }
  }

  for (let i = 0; i < organiser.length; i++) {
    await User.findOne({ email: organiser[i].email, roleModel: "Student" })
      .then((data) => {
        if (data) {
          organiser[i].user = data._id;
        } else {
          checkOrganiser = false;
          index = i;
        }
      })
      .catch((err) => {
        response.errMessage = err.message;
        fs.unlinkSync(req.file.path);
        return res.status(400).json(response);
      });
  }

  if (!checkOrganiser) {
    fs.unlinkSync(req.file.path);
    response.message = `${organiser[index].email} is not registered with portal or not a student`;
    return res.status(400).json(response);
  }

  let image;
  if (req.file.originalname != "") {
    if (process.env.NODE_ENV == "prod")
      image = process.env.APP_URL + "/images/events/" + req.file.filename;
    if (process.env.NODE_ENV == "test")
      image = process.env.APP_TEST_URL + "/images/events/" + req.file.filename;
    if (process.env.NODE_ENV == "dev")
      image = process.env.APP_DEV_URL + "/images/events/" + req.file.filename;
  }

  let event = new Event({
    name,
    body: DOMPurify.sanitize(body),
    image,
    eventDates: { startDate: startDate, endDate: endDate },
    registrationLink,
    createdBy: _id,
    organiser,
    slug: randomString + "-" + slugify(name, { lower: true }),
    isOpenForAll,
    // count: 0,
    viewedBy: [],
    fest: "Regular",
    reportStatus: "Unapproved",
  });

  // Saving Data
  await event
    .save()
    .then((result) => {
      let response = { success: false, message: "" };
      if (result) {
        response.success = true;
        response.message = "Event Created Successful";
        return res.status(201).json(response);
      }
    })
    .catch((err) => {
      fs.unlinkSync(req.file.path);
      response.errMessage = err.message;
      response.message = "Failed to create event , please try again";
      return res.status(400).json(response);
    });
};

// GET API FORMAT
module.exports.getEvent = async (req, res) => {
  let response = {
    success: false,
    data: { upcoming: "", recent: "", totalPage: "" },
  };
  const today = new Date();
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const startIndex = (page - 1) * limit;

  let promises = [];

  //upcoming event
  promises.push(
    Event.find({
      "eventDates.startDate": { $gte: today.toDateString() },
    })
      .sort({ "eventDates.startDate": 1 })
      .select("name eventDates.startDate image slug fest")
  );

  //recent event
  promises.push(
    Event.find({
      "eventDates.startDate": { $lt: today.toDateString() },
    })
      .sort({ "eventDates.startDate": -1 })
      .limit(limit)
      .skip(startIndex)
      .select("name eventDates.startDate image slug fest")
  );

  //total page
  promises.push(
    Event.countDocuments({
      "eventDates.startDate": { $lt: today.toDateString() },
    })
  );

  Promise.all(promises)
    .then(([upcoming, recent, totalPage]) => {
      if (upcoming || (recent && totalPage)) {
        response.success = true;
        response.data.upcoming = upcoming;
        response.data.recent = recent;
        response.data.totalPage = Math.ceil(totalPage / limit); //! Formula
        return res.status(200).json(response);
      } else {
        response.Message = "Could get the Events for you , please try again";
        return res.status(400).json(response);
      }
    })
    .catch((err) => {
      response.errMessage = err.message;
      return res.status(400).json(response);
    });
};

// UPDATE API FORMAT
module.exports.eventUpdate = async (req, res) => {
  const { slug } = req.params;
  const userId = req.user.userId;
  let randomString = nanoid(5);
  let checkOrganiser = true;
  let response = { success: false, message: "" };
  let newSlug;
  let newStatus;

  const validate = (url) => {
    let pattern =
      /(ftp|http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-\/]))?/;
    return pattern.test(url);
  };

  let {
    name,
    body,
    startDate,
    endDate,
    report,
    reportStatus,
    registrationLink,
    oldImage,
    organisers,
    isOpenForAll,
  } = req.body;

  if (!name) {
    response.message = "Please provide a name to the event";
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.status(400).json(response);
  } else if (!body && body.length < 70) {
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    response.message =
      "Please provide a description to the event and add some more lines";
    return res.status(400).json(response);
  } else if (!startDate) {
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    response.message = "Please provide a start date to the event";
    return res.status(400).json(response);
  } else if (endDate < startDate) {
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    response.message = "Please enter correct end date";
    return res.status(400).json(response);
  } else if (registrationLink) {
    if (!validate(registrationLink)) {
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      response.message = "Please enter a valid registration link";
      return res.status(400).json(response);
    }
  } else if (report) {
    if (!validate(report)) {
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      response.message = "Please enter a valid report link";
      return res.status(400).json(response);
    }
  }

  if (req.file) {
    temp = req.file.filename.split(".");
    fileType = temp[temp.length - 1];
    if (process.env.NODE_ENV == "prod")
      image = process.env.APP_URL + "/images/events/" + req.file.filename;
    if (process.env.NODE_ENV == "test")
      image = process.env.APP_TEST_URL + "/images/events/" + req.file.filename;
    if (process.env.NODE_ENV == "dev")
      image = process.env.APP_DEV_URL + "/images/events/" + req.file.filename;
  } else {
    image = oldImage;
  }

  let organiser = JSON.parse(organisers);
  if (organiser) {
    for (let i = 0; i < organiser.length; i++) {
      await User.find({ email: organiser[i].user.email, roleModel: "Student" })
        .then((data) => {
          organiser[i].user = data[0]._id;
        })
        .catch((err) => {
          response.message = `${organiser[i].user.email} is not registered with portal or not a student`;
          response.errMessage = err.message;
          checkOrganiser = false;
          // return res.status(400).json(response);
        });
    }
  }

  if (!checkOrganiser) {
    return res.status(400).json(response);
  }

  if (report === undefined) report = "";

  await Event.findOne({ slug })
    .then((data) => {
      if (data.name != name) {
        newSlug = randomString + "-" + slugify(name, { lower: true });
      } else {
        newSlug = slug;
      }
      if ((data.report = report || data.report != report)) {
        newStatus = "Unapproved";
      }
    })
    .catch((err) => {
      response.errMessage = err.message;
      response.message = "Failed to update event , please try again";
      return res.status(400).json(response);
    });

  let event = {
    name,
    body: DOMPurify.sanitize(body),
    eventDates: { startDate: startDate, endDate: endDate },
    report,
    reportStatus: newStatus,
    image,
    registrationLink,
    organiser,
    slug: newSlug,
    isOpenForAll,
  };

  //   Saving Data
  await Event.findOneAndUpdate({ slug, createdBy: userId }, event, {
    new: true,
  })
    .then(() => {
      if (image != oldImage) {
        let imageName = oldImage.split("/");
        let imagepath =
          path.join(__dirname, "../public/images/events/") +
          imageName[imageName.length - 1];
        if(fs.existsSync(imagepath)) {
        fs.unlink(imagepath, (err) => {
          if (err) {
            response.errMessage = err.message;
            response.message = "Failed to update event , please try again";
            return res.status(400).json(response);
          }
        });
      }
      }
      response.success = true;
      response.message = "Event updated Successfully";
      return res.status(201).json(response);
    })
    .catch((err) => {
      response.errMessage = err.message;
      response.message = "Failed to update event , please try again";
      return res.status(400).json(response);
    });
};

// event delete
module.exports.eventDelete = async (req, res) => {
  const { slug } = req.params;
  console.log(`eventDelete slug: ${slug}`);
  const userId = req.user.userId;
  let imageName;
  let checkOrganiser = true;
  let response = { success: false, message: "" };
  try {
    const event = await Event.findOne({ slug, createdBy: userId });
    if (event) {
      for (let i = 0; i < event.winner.length; i++) {
        if (event.winner[i].isGstian) {
          const student = await User.findOne({ _id: event.winner[i].user });
          await Student.findOneAndUpdate(
            { createdBy: student._id },
            { $pull: { winner: { event: event._id } } }
          );
        }
      }
      for (let j = 0; j < event.organiser.length; j++) {
        const user = await User.findOne({ _id: event.organiser[j].user });
        if (
          event.organiser[j].position == "Event Head" ||
          event.organiser[j].position == "Head"
        ) {
          await User.findOneAndUpdate(
            { _id: user._id },
            { $set: { isEventHead: false } }
          );
          await Student.findOneAndUpdate(
            { createdBy: user._id },
            { $unset: { tmlEventId: "" } }
          );
        } else {
          await User.findOneAndUpdate(
            { _id: user._id },
            { $set: { isEventHead: false } }
          );
          await Student.findOneAndUpdate(
            { createdBy: user._id },
            { $unset: { tmlEventId: "" } }
          );
        }
      }
      // Todo: eventHead boolean change
      if (!checkOrganiser) {
        fs.unlinkSync(req.file.path);
        response.message = `Event not deleted , please try again`;
        return res.status(400).json(response);
      }

      const result = await Event.findOneAndDelete({ slug, createdBy: userId });
      imageName = result.image.split("/");
      let imagepath =
        path.join(__dirname, "../public/images/events/") +
        imageName[imageName.length - 1];
        if(fs.existsSync
        (imagepath)) {
      fs.unlinkSync(imagepath);
      response.success = true;
      response.message = "Event deleted successfully";
      res.status(200).json(response);
        }
    } else {
      response.message = "Event not found, please try again";
      return res.status(400).json(response);
    }
  } catch (error) {
    response.message = "Event not deleted , please try again";
    response.errMessage = error.message;
    return res.status(400).json(response);
  }
};

//event individual
module.exports.eventSingle = async (req, res) => {
  let response = { success: false };
  try {
    const { slug } = req.params;
    let event = await Event.findOne({ slug: slug })
      .populate({
        path: "reportRejection",
        select: "rejectedBy reason",
        populate: {
          path: "rejectedBy",
          select: "name",
        },
      })
      .populate({
        path: "createdBy",
        populate: { path: "role", model: "Team", select: "name slug" },
      })
      .populate({
        path: "organiser.user winner.user",
        populate: {
          path: "role",
          model: "Student",
          select: "name socialProfile slug",
        },
      });
    if (event) {
      // event.count++;
      // if (!event.viewedBy.includes(userId)) {
      //   event.viewedBy.push(userId);
      // }
      // event.save();
      event.winner.sort((a, b) => a.displayPosition - b.displayPosition);
      event.organiser.sort((a, b) => a.displayPosition - b.displayPosition);
      response.success = true;
      response.data = event;
      return res.status(200).json(response);
    } else {
      response.message = "Could not get the event , please try again";
      return res.status(400).json(response);
    }
  } catch (error) {
    response.message = error.message;
    return res.status(400).json(response);
  }
};

module.exports.eventWinnersCreate = async (req, res) => {
  const { slug } = req.params;
  const userId = req.user.userId;
  let response = { success: false, message: "" };

  try {
    const { winners } = req.body;
    const auth = await Event.findOne({
      slug: slug,
      createdBy: userId,
    });
    if (!auth) {
      response.message = "Not Authorized";
      return res.status(401).json(response);
    }
    if (winners.isGstian) {
      const user = await User.findOne({ email: winners.email });
      if (!user) {
        response.message = `${winners.email} is not registered with portal`;
        return res.status(400).json(response);
      }
      const event = await Event.findOneAndUpdate(
        {
          slug: slug,
          createdBy: userId,
          "winner.user": { $ne: user._id },
        },
        {
          $push: {
            winner: {
              user: user._id,
              rank: winners.rank,
              displayPosition: winners.displayPosition,
              isGstian: winners.isGstian,
              name: user.name,
            },
          },
        }
      );

      if (!event) {
        response.message = `${winners.email} is already added`;
        return res.status(400).json(response);
      }
      await Student.findOneAndUpdate(
        { createdBy: user._id },
        { $push: { winner: { rank: winners.rank, event: event._id } } }
      );
    } else {
      const event = await Event.findOneAndUpdate(
        {
          slug: slug,
          createdBy: userId,
        },
        {
          $push: {
            winner: {
              user: null,
              rank: winners.rank,
              displayPosition: winners.displayPosition,
              isGstian: winners.isGstian,
              name: winners.name,
            },
          },
        }
      );
      if (!event) {
        response.message = `Not Authorized`;
        return res.status(400).json(response);
      }
    }
    response.success = true;
    response.message = "Winner Added Successfully";
    return res.status(201).json(response);
  } catch (error) {
    response.message = "Please try again , failed to add winner";
    response.errMessage = error.message;
    return res.status(400).json(response);
  }
};

module.exports.deleteWinner = async (req, res) => {
  let response = {
    success: false,
    message: "",
  };
  const userId = req.user.userId;
  const { slug } = req.params;
  try {
    const { _id, isGstian, user } = req.body;
    const event = await Event.findOneAndUpdate(
      { createdBy: userId, slug },
      { $pull: { winner: { _id } } }
    );
    if (!event) {
      response.message = "Not Authorized";
      return res.status(401).json(response);
    }
    if (isGstian) {
      const student = await User.findOne({ email: user.email });
      await Student.findOneAndUpdate(
        { createdBy: student._id },
        { $pull: { winner: { event: event._id } } }
      );
    }
    response.success = true;
    response.message = "winner deleted successfully";
    return res.status(200).json(response);
  } catch (error) {
    response.message = "Please try again , failed to add winner";
    response.errMessage = error.message;
    return res.status(400).json(response);
  }
};

// GET API FORMAT
module.exports.getMyEvent = async (req, res) => {
  let response = {
    success: false,
    data: { upcoming: "", recent: "", totalPage: "" },
  };
  const userId = req.user.userId;
  const today = new Date();
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const startIndex = (page - 1) * limit;

  let promises = [];

  //upcoming event
  promises.push(
    Event.find({
      "eventDates.startDate": { $gte: today.toDateString() },
      createdBy: userId,
    })
      .sort({ "eventDates.startDate": 1 })
      .select(
        "name eventDates.startDate image slug fest reportStatus reportRejection"
      )
      .populate({
        path: "reportRejection",
        select: "rejectedBy reason",
        populate: {
          path: "rejectedBy",
          select: "name",
        },
      })
  );

  //recent event
  promises.push(
    Event.find({
      "eventDates.startDate": { $lt: today.toDateString() },
      createdBy: userId,
    })
      .sort({ "eventDates.startDate": -1 })
      .select(
        "name eventDates.startDate image slug report fest reportStatus reportRejection"
      )
      .populate({
        path: "reportRejection",
        select: "rejectedBy reason",
      })
      .limit(limit)
      .skip(startIndex)
  );

  //total page
  promises.push(
    Event.countDocuments({
      "eventDates.startDate": { $lt: today.toDateString() },
      createdBy: userId,
    })
  );

  Promise.all(promises)
    .then(([upcoming, recent, totalPage]) => {
      if (upcoming || (recent && totalPage)) {
        response.success = true;
        response.data.upcoming = upcoming;
        response.data.recent = recent;
        response.data.totalPage = Math.ceil(totalPage / limit);
        return res.status(200).json(response);
      } else {
        response.message = "No Events found , please try again";
        return res.status(400).json(response);
      }
    })
    .catch((err) => {
      response.errMessage = err.message;
      return res.status(400).json(response);
    });
};
