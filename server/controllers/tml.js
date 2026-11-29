const { nanoid } = require("nanoid");
let path = require("path");
const fs = require("fs");
const slugify = require("slugify");
const mongoose = require("mongoose");
const createDOMPurify = require("dompurify");
const { JSDOM } = require("jsdom");
const DOMPurify = createDOMPurify(new JSDOM("").window);
const User = require("../models/User");
const Student = require("../models/Student.js");
const Event = require("../models/Events");
const TmlRegistration = require("../models/TmlRegistrations");
const NonGstian = require("../models/NonGstian");
const Events = require("../models/Events");
const XLSX = require("xlsx");
const jsonexport = require("jsonexport");
const TmlRegistrations = require("../models/TmlRegistrations");

//Create Tml Event
module.exports.eventTmlCreate = async (req, res) => {
  const _id = req.user.userId;
  const eventId = mongoose.Types.ObjectId();
  let studentId;
  let randomString = nanoid(5);
  let checkOrganiser = true,
    // checkEventHead = true,
    index;
  let response = { success: false, message: "", errMessage: "" };
  const {
    name,
    body,
    startDate,
    endDate,
    // registrationLink,
    organisers,
    fee,
    location,
    isOpenForAll,
    isGroupEvent,
    numberOfParticipant,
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
  } else if (isGroupEvent != "false") {
    if (!numberOfParticipant || numberOfParticipant <= 1) {
      response.message = "Please enter valid Participant number";
      return res.status(400).json(response);
    }
  }
  // else if (registrationLink) {
  //   if (!validate(registrationLink)) {
  //     fs.unlinkSync(req.file.path);
  //     response.message = "Please enter a valid link";
  //     return res.status(400).json(response);
  //   }
  // }
  for (let i = 0; i < organiser.length; i++) {
    const user = await User.findOne({ email: organiser[i].email });
    if (!user) {
      fs.unlinkSync(req.file.path);
      response.message = `User with email ${organiser[i].email} not found`;
      return res.status(400).json(response);
    }
    if (user.isEventHead) {
      fs.unlinkSync(req.file.path);
      response.message = `User with email ${organiser[i].email} is already an event head`;
      return res.status(400).json(response);
    }
  }
  for (let i = 0; i < organiser.length; i++) {
    await User.findOne({ email: organiser[i].email })
      .then(async (data) => {
        if (data) {
          // if (data.isEventHead === true) {
          //   checkEventHead = false;
          //   index = i;
          // }
          organiser[i].user = data._id;
          if (organiser[i].position === "Event Head") {
            studentId = data.role;
            await Student.findOneAndUpdate(
              { _id: studentId },
              { $set: { tmlEventId: eventId } },
              { new: true }
            )
              .then((data) => { })
              .catch((err) => {
                fs.unlinkSync(req.file.path);
                response.errMessage = err.message;
                return res.status(400).json(response);
              });
            data.isEventHead = true;
            await data.save();
          }
        } else {
          checkOrganiser = false;
          index = i;
        }
      })
      .catch((err) => {
        response.errMessage = err.message;
        checkOrganiser = false;
        fs.unlinkSync(req.file.path);
        return res.status(400).json(response);
      });
  }

  // if (!checkEventHead) {
  //   fs.unlinkSync(req.file.path);
  //   response.message = ${organiser[index].email} is already an event head;
  //   return res.status(400).json(response);
  // }

  if (!checkOrganiser) {
    fs.unlinkSync(req.file.path);
    response.message = `${organiser[index].email} is not registered with portal`;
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
    _id: eventId,
    name,
    body: DOMPurify.sanitize(body),
    image,
    eventDates: { startDate: startDate, endDate: endDate },
    // registrationLink,
    createdBy: _id,
    organiser,
    slug: randomString + "-" + slugify(name, { lower: true }),
    isOpenForAll,
    // count: 0,
    isGroupEvent,
    numberOfParticipant,
    fee,
    location,
    viewedBy: [],
    fest: "TML",
  });

  // Saving Data
  await event
    .save()
    .then((result) => {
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
// UPDATE TML API FORMAT
module.exports.eventTmlUpdate = async (req, res) => {
  const { slug } = req.params;
  const userId = req.user.userId;
  let randomString = nanoid(5);
  let checkOrganiser = true;
  let studentId, eventId;
  let response = { success: false, message: "", errMessage: "" };
  let newSlug = slug;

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
    // registrationLink,
    oldImage,
    oldOrganisers,
    organisers,
    isOpenForAll,
    isGroupEvent,
    location,
    fee,
    numberOfParticipant,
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
  } else if (isGroupEvent != "false") {
    if (!numberOfParticipant || numberOfParticipant <= 1) {
      response.message = "Please enter valid Participant number";
      return res.status(400).json(response);
    }
  }
  // else if (report) {
  //   if (!validate(report)) {
  //     if (req.file) {
  //       fs.unlinkSync(req.file.path);
  //     }
  //     response.message = "Please enter a valid report link";
  //     return res.status(400).json(response);
  //   }
  // }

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

  let oldOrganiser = JSON.parse(oldOrganisers);
  let organiser = JSON.parse(organisers);
  if (organiser) {
    for (let i = 0; i < organiser.length; i++) {
      const user = await User.findOne({ email: organiser[i].user.email });
      if (!user) {
        response.message = `User with email ${organiser[i].user.email} not found`;
        return res.status(400).json(response);
      }

      if (user.isEventHead) {
        for (let j = 0; j < oldOrganiser.length; j++) {
          let isAlreadyEventHead = true;
          if (oldOrganiser[j].user) {
            if (organiser[i].user.email){
              continue;
            }
            else {
              if (oldOrganiser[j].user.email === organiser[i].user.email) {
                isAlreadyEventHead = false;
                break;
              }
            }
          }

          if (isAlreadyEventHead) {
            response.message = `User with email ${organiser[i].user.email} is already an event head`;
            return res.status(400).json(response);
          }
        }
      }
    }

    for (let i = 0; i < organiser.length; i++) {
      await User.findOne({ email: organiser[i].user.email })
        .then(async (data) => {
          organiser[i].user = data._id;
          if (organiser[i].position === "Event Head") {
            studentId = data.role;
            data.isEventHead = true;
            await data.save();
          }
        })
        .catch((err) => {
          response.message = `Something went wrong please try again`;
          response.errMessage = err.message;
          checkOrganiser = false;
        });
    }
  }
  const dbData = await Event.findOne({ slug });
  
  if(oldOrganiser){
    for (let i = 0 ; i <oldOrganiser.length ; i++){
      for (let j = 0; j < organiser.length; j++) {
        if (organiser[j].email === oldOrganiser[i].user.email) {
          continue;
        }
        else{
          const alreadyHead = await User.findOne({ _id : oldOrganiser[i].user});
          const user = await User.findOne({ email: alreadyHead.email });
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
    }
  }

  if (oldOrganiser) {
    for (let i = 0 ; i <oldOrganiser.length ; i++){
      for (let j = 0; j < dbData.organiser.length; j++) {
        const org = await User.findOne({ _id: dbData.organiser[j].user});
        if (org.email === oldOrganiser[j].user.email) {
          continue;
        }
        else{
          const alreadyHead = await User.findOne({ _id : dbData.organiser[j].user});
          const user = await User.findOne({ email: alreadyHead.email });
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
    }
    
  }


  if (!checkOrganiser) {
    return res.status(400).json(response);
  }

  if (report === undefined) report = "";
  let newStatus;
  await Event.findOne({ slug })
    .then((data) => {
      eventId = data._id;
      if (data.name != name) {
        newSlug = randomString + "-" + slugify(name, { lower: true });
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

  await Student.findOneAndUpdate(
    { _id: studentId },
    { $set: { tmlEventId: eventId } },
    { new: true }
  )
    .then((data) => {
      // console.log(data);
    })
    .catch((err) => {
      fs.unlinkSync(req.file.path);
      console.log(err, "error 3");
      response.errMessage = err.message;
      response.message = `Something went wrong, please try again`;
      return res.status(400).json(response);
    });

  let event = {
    name,
    body: DOMPurify.sanitize(body),
    eventDates: { startDate: startDate, endDate: endDate },
    report,
    reportStatus: newStatus,
    image,
    organiser,
    slug: newSlug,
    isOpenForAll,
    isGroupEvent,
    location,
    fee,
    numberOfParticipant,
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
          if(fs.existsSync
          (imagepath)){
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


module.exports.getTmlEvents = async (req, res) => {
  let { team, name } = req.query;
  let response = {
    success: false,
    data: { result: "", totalPage: "" },
  };

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const startIndex = (page - 1) * limit;

  if (!name) name = "";
  try {
    const regex = new RegExp(name, 'i');

    let result = await Event.find({
      fest: "TML",
      name: regex,
      // $or: [
      //   { registrationLink: { $exists: false } },
      //   { registrationLink: { $eq: null } },
      // ],
    })
      .populate({
        path: "createdBy",
        populate: { path: "role", model: "Team", select: "name profile slug" },
      })
      .populate({
        path: "organiser.user",
        populate: {
          path: "role",
          model: "Student",
          select: "name profile slug",
        },
      })
      .sort({ name: 1 })
      .collation({ locale: "en", caseLevel: true });
    let teamList = await User.find({ roleModel: "Team" })
      .select("name isGroupEvent numberOfParticipant")
      .sort({ name: 1 })
      .collation({ locale: "en", caseLevel: true });
    if (team) {
      result = result.filter((item) => item.createdBy.name == team);
    }

    if (result.length > 0) {
      totalPage = Math.ceil(result.length / limit);
      result = result.slice(startIndex, page * limit);
      response.success = true;
      response.errMessage = undefined;
      response.message = undefined;
      response.data.result = result;
      response.data.totalPage = totalPage;
    } else {
      response.errMessage = undefined;
      response.data.totalPage = 1;
      response.message = "No results found";
    }
    response.data.teamList = teamList;
    return res.status(200).json(response);
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};

module.exports.gstianRegistration = async (req, res) => {
  const { slug } = req.params;
  const userId = req.user.userId;
  let response = { success: false, message: "", errMessage: "" };
  let registration;

  try {
    let event = await Events.findOne({ slug: slug }).select(
      "name image createdBy fee"
    );

    if (event) {
      let student = await Student.findOne({ createdBy: userId });

      if (student) {
        let registered = await TmlRegistration.findOne({
          role: userId,
          event: event._id,
        });
        if (registered) {
          response.message = "You are already registered to this event";
          return res.status(400).send(response);
        }
        if (!student.contactNumber) {
          response.message = "Please provide appropriate contact no.";
          return res.status(400).send(response);
        }

        if (event.fee === "Free") {
          registration = new TmlRegistration({
            role: userId,
            roleModel: student.roleModel,
            event: event._id,
            paymentStatus: "Paid",
            isApprove: "Approved",
          });
        } else {
          registration = new TmlRegistration({
            role: userId,
            roleModel: student.roleModel,
            event: event._id,
          });
        }
        let participant = await registration.save();
        if (participant) {
          response.success = true;
          response.message = "Registered successfully";
          return res.status(200).json(response);
        } else {
          response.message = "Failed to register, please try again";
          return res.status(400).json(response);
        }
      } else {
        response.message = `You are not registered with portal`;
        return res.status(400).json(response);
      }
    } else {
      response.message = "Event not found";
      return res.status(400).json(response);
    }
  } catch (err) {
    response.errMessage = err.message;
    response.message = "Failed to register, please try again";
    return res.status(400).json(response);
  }
};

module.exports.registerNonGstain = async (req, res) => {
  const { name, email, contactNumber, college, slug } = req.body;
  let response = { success: false, message: "" };

  const validateEmail = (url) => {
    let pattern = /^[a-zA-Z0-9_.+-]+@[a-zA-Z]+\.[a-zA-Z]+$/;
    return pattern.test(url);
  }

  try {
    if (!name) {
      response.message = "Please enter a name";
      return res.status(400).json(response);
    } else if (!email) {
      response.message = "Please enter an email";
      return res.status(400).json(response);
    } else if (!validateEmail(email)) {
      response.message = "Please enter a valid email";
      return res.status(400).json(response);
    } else if (!college) {
      response.message = "Please enter a college name";
      return res.status(400).json(response);
    } else if (!contactNumber || contactNumber.length !== 10) {
      response.message = "Please enter a contact number";
      return res.status(400).json(response);
    }
    // else if (!eventId) {
    //   response.message = "Please enter an event";
    //   return res.status(400).json(response);
    // }

    const event = await Event.findOne({ slug });
    if (!event) {
      response.message = "Please enter a valid event";
      return res.status(400).json(response);
    }
    if (req.tmlEventId.toString() !== event._id.toString()) {
      response.message = `Not Authorized`;
      return res.status(400).json(response);
    }
    let nonGstian = new NonGstian({
      name,
      email,
      contactNumber,
      college,
    });
    nonGstian = await nonGstian.save();

    let tmlRegistration = new TmlRegistration({
      role: nonGstian._id,
      roleModel: "NonGstian",
      event: event._id,
      teamLeader: true,
    });
    await tmlRegistration.save();

    response.success = true;
    response.message = "Non-Gstian registered successfully";
    res.status(201).json(response);
  } catch (err) {
    response.errMessage = err.message;
    response.message = "Something went wrong. Please try again.";
    res.status(400).json(response);
  }
};

module.exports.participatedIn = async (req, res) => {
  const userId = req.user.userId;
  let { team, name } = req.query;
  let response = {
    success: false,
    data: { result: "", totalPage: "" },
    message: "",
    errMessage: "",
  };
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const startIndex = (page - 1) * limit;
  if (!name) name = "";
  try {
    let events = await TmlRegistration.find({
      role: userId,
    })
      .sort({ createdAt: -1 })
      .select("event paidAmount paymentStatus")
      .populate({
        path: "event",
        populate: {
          path: "createdBy organiser.user fee",
          select: "name profile slug",
        },
      });
    let result = events.filter((item) => item.event.name.startsWith(name));
    let teamList = await User.find({ roleModel: "Team" })
      .select("name")
      .sort({ name: 1 })
      .collation({ locale: "en", caseLevel: true });
    if (team) {
      result = result.filter((item) => item.event.createdBy.name == team);
    }
    if (result.length > 0) {
      totalPage = Math.ceil(result.length / limit);
      result = result.slice(startIndex, page * limit);
      response.success = true;
      response.message = "You haven't yet participated in event";
      response.data.result = result;
      response.data.teamList = teamList;
      response.data.totalPage = totalPage;
      res.status(200).json(response);
    } else {
      response.errMessage = undefined;
      response.data.result = undefined;
      response.data = undefined;
      response.message = "You haven't yet participated in event";
      return res.status(200).json(response);
    }
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};

module.exports.getParticipants = async (req, res) => {
  let { email, isApprove } = req.query;
  let { slug } = req.params;
  let response = {
    success: false,
    data: { searchData: "", totalPage: "" },
    message: "",
    errMessage: "",
  };
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const startIndex = (page - 1) * limit;
  let find = {};
  if (isApprove) find.isApprove = isApprove;

  try {
    let event = await Events.findOne({ slug: slug })
      .select("name slug fee isGroupEvent")
      .populate({ path: "createdBy", model: "User", select: "name" });
    if (event.fee === "Free") find.isApprove = "Approved";
    let Gstian = await TmlRegistration.find({
      $and: [
        find,
        {
          roleModel: "Student",
          event: event._id,
          paymentStatus: { $in: ["Processing", "Paid"] },
          teamLeader: true,
        },
      ],
    }).populate({
      path: "role",
      model: "User",
      select: "name email",
      populate: {
        path: "role",
        model: "Student",
        select: "contactNumber",
      },
    });

    let NonGstian = await TmlRegistration.find({
      $and: [
        find,
        {
          roleModel: "NonGstian",
          event: event._id,
          paymentStatus: { $in: ["Processing", "Paid"] },
          teamLeader: true,
        },
      ],
    }).populate({
      path: "role",
      model: "NonGstian",
      select: "name email college contactNumber",
    });

    let searchData = Gstian.concat(NonGstian).sort((a, b) =>
      a.role.name.localeCompare(b.role.name)
    );

    let totalParticipants = await TmlRegistration.find({
      event: event._id,
      paymentStatus: { $in: ["Processing", "Paid"] },
      teamLeader: true,
    });
    let approvedParticipants = totalParticipants.filter(
      (item) => item.isApprove === "Approved"
    );
    let unapprovedParticipants = totalParticipants.filter(
      (item) => item.isApprove === "Unapproved"
    );
    let unapprovedPayment = 0;
    for (let i = 0; i < unapprovedParticipants.length; i++) {
      unapprovedPayment += unapprovedParticipants[i].paidAmount;
    }

    let gstian = [];
    let nonGstian = [];
    if (event.isGroupEvent) {
      for (let i = 0; i < Gstian.length; i++) {
        let team = await TmlRegistration.find({
          teamId: Gstian[i].teamId,
        }).populate({
          path: "role",
          model: "User",
          select: "name email",
          populate: {
            path: "role",
            model: "Student",
            select: "contactNumber",
          },
        });
        gstian.push(team);
      }
      for (let i = 0; i < NonGstian.length; i++) {
        let team = await TmlRegistration.find({
          teamId: NonGstian[i].teamId,
        }).populate({
          path: "role",
          model: "NonGstian",
          select: "name email college contactNumber",
        });
        nonGstian.push(team);
      }
      // for (let i = 0; i < approvedParticipants.length; i++) {
      //   let team = await TmlRegistration.find({ teamId: approvedParticipants[i].teamId });
      //   approved.push(team);
      // }
      // for (let i = 0; i < unapprovedParticipants.length; i++) {
      //   let team = await TmlRegistration.find({ teamId : unapprovedParticipants[i].teamId });
      //   unapproved.push(team);
      // }
      searchData = gstian.concat(nonGstian);
    }
    if (email && !event.isGroupEvent) {
      searchData = searchData.filter((item) =>
        item.role.email.toLowerCase().includes(email)
      );
    } else if (email && event.isGroupEvent) {
      searchData = searchData.filter((item) =>
        item[0].role.email.toLowerCase().includes(email)
      );
    }

    if (searchData) {
      let totalPage = Math.ceil(searchData.length / limit);
      searchData = searchData.slice(startIndex, page * limit);
      response.success = true;
      response.data.totalPage = totalPage;
      response.data.totalParticipants = totalParticipants.length;
      response.data.approvedParticipants = approvedParticipants.length;
      response.data.unapprovedPayment = unapprovedPayment;
      response.data.event = event;
      response.data.searchData = searchData;
      response.errMessage = undefined;
    } else {
      response.message = "No results found";
    }
    return res.status(200).json(response);
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};

module.exports.updatePayment = async (req, res) => {
  // const { amount } = req.body;
  const amount = parseInt(req.body.amount);
  const registrationId = req.params.id;
  let response = { success: false, message: "" };
  let paymentStatus = "Pending";

  try {
    const registration = await TmlRegistration.findOne({
      _id: registrationId,
    }).populate("event", "fee");
    let fee = parseInt(registration.event.fee);
    if (!registration) {
      response.message = "Please enter a valid registration id";
      return res.status(400).json(response);
    }
    if (registration.teamId) {
      if (amount > fee || amount < 0) {
        response.message = "Please enter a valid payment amount bb";
        return res.status(400).json(response);
      }
      if (amount == fee) {
        paymentStatus = "Processing";
      }
      let result = await TmlRegistration.updateMany(
        { teamId: registration.teamId },
        { $set: { paidAmount: amount, paymentStatus } },
        { new: true }
      );
      if (!result) {
        response.message = `Not Authorized`;
        return res.status(400).json(response);
      }
      response.success = true;
      response.message = "Payment updated successfully";
      res.status(201).json(response);
    } else {
      if (fee < amount || amount < 0) {
        response.message = "Please enter a valid payment amount";
        return res.status(400).json(response);
      }
      if (fee == amount) {
        paymentStatus = "Processing";
      }

      let result = await TmlRegistration.findOneAndUpdate(
        { _id: registrationId, event: req.tmlEventId },
        { $set: { paidAmount: amount, paymentStatus } },
        { new: true }
      );

      if (!result) {
        response.message = `Not Authorized`;
        return res.status(400).json(response);
      }
      response.success = true;
      response.message = "Payment updated successfully";
      res.status(201).json(response);
    }
  } catch (err) {
    response.errMessage = err.message;
    response.message = "Something went wrong. Please try again.";
    res.status(400).json(response);
  }
};

module.exports.updatePlayerStatus = async (req, res) => {
  const { playedStatus } = req.body;
  const registrationId = req.params.id;

  let response = { success: false, message: "" };

  try {
    const registration = await TmlRegistration.findOne({
      _id: registrationId,
    }).populate("event", "fee");

    if (!registration) {
      response.message = "Please enter a valid registration id";
      return res.status(400).json(response);
    }

    if (!playedStatus) {
      response.message = "Please select a valid Player Status";
      return res.status(400).json(response);
    }
    let result;
    if (registration.teamId) {
      result = await TmlRegistration.updateMany(
        {
          // _id: registrationId,
          // event: req.tmlEventId
          teamId: registration.teamId,
        },
        { $set: { playedStatus: playedStatus } },
        { new: true }
      );
    } else {
      result = await TmlRegistration.findOneAndUpdate(
        {
          _id: registrationId,
          // event: req.tmlEventId
        },
        { $set: { playedStatus: playedStatus } },
        { new: true }
      );
    }

    if (!result) {
      response.message = `Not Authorized`;
      return res.status(400).json(response);
    }
    response.success = true;
    response.message = "Player Status updated successfully";
    res.status(201).json(response);
  } catch (err) {
    response.errMessage = err.message;
    response.message = "Something went wrong. Please try again.";
    res.status(400).json(response);
  }
};

//TODO: Sending receipt remaining
module.exports.registrationApprove = async (req, res) => {
  const { approve } = req.body;
  const registrationId = req.params.id;
  let response = { success: false, message: "" };
  let isApprove = "Unapproved",
    paymentStatus = "Processing";

  if (approve == true) {
    isApprove = "Approved";
    paymentStatus = "Paid";
  }

  const registration = await TmlRegistration.findOne({
    _id: registrationId,
    paymentStatus: { $in: ["Processing", "Paid"] },
  });

  console.log(registration.teamId, "leader");

  if (registration.teamId) {
    TmlRegistration.updateMany(
      {
        paymentStatus: { $in: ["Processing", "Paid"] },
        teamId: registration.teamId,
      },
      { $set: { isApprove, paymentStatus } },
      { new: true }
    )
      .then((result) => {
        if (!result) {
          response.message = "Something went wrong. Please try again.";
          return res.status(400).json(response);
        }

        response.success = true;
        if (result.isApprove == "Approved") {
          response.message = "Approved successfully";
        } else {
          response.message = "Unapproved successfully";
        }
        res.status(201).json(response);
      })
      .catch((err) => {
        response.errMessage = err.message;
        response.message = "Something went wrong. Please try again.";
        res.status(400).json(response);
      });
  } else {
    TmlRegistration.findOneAndUpdate(
      { _id: registrationId, paymentStatus: { $in: ["Processing", "Paid"] } },
      { $set: { isApprove, paymentStatus } },
      { new: true }
    )
      .then((result) => {
        if (!result) {
          response.message = "Something went wrong. Please try again.";
          return res.status(400).json(response);
        }
        response.success = true;
        if (result.isApprove == "Approved") {
          response.message = "Approved successfully";
        } else {
          response.message = "Unapproved successfully";
        }
        res.status(201).json(response);
      })
      .catch((err) => {
        response.errMessage = err.message;
        response.message = "Something went wrong. Please try again.";
        res.status(400).json(response);
      });
  }
};

module.exports.getEventHead = async (req, res) => {
  const id = req.user.userId;
  let { email, status } = req.query;
  let response = {
    success: false,
    data: { searchData: "", totalPage: "" },
    message: "",
    errMessage: "",
  };
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const startIndex = (page - 1) * limit;
  let find = {};
  if (status) find.paymentStatus = status;

  try {
    let student = await Student.findOne({ createdBy: id });
    let event = await Events.findOne({ _id: student.tmlEventId })
      .select("name slug fee isGroupEvent numberOfParticipant")
      .populate({ path: "createdBy", model: "User", select: "name" })
      .populate({
        path: "createdBy",
        populate: { path: "role", model: "Team", select: "slug" },
      });
    if (event.fee === "Free") find.paymentStatus = "Paid";

    let Gstian = await TmlRegistration.find({
      $and: [
        find,
        { roleModel: "Student", event: event._id, teamLeader: true },
      ],
    }).populate({
      path: "role",
      model: "User",
      select: "name email",
      populate: {
        path: "role",
        model: "Student",
        select: "contactNumber",
      },
    });

    let NonGstian = await TmlRegistration.find({
      $and: [
        find,
        { roleModel: "NonGstian", event: event._id, teamLeader: true },
      ],
    }).populate({
      path: "role",
      model: "NonGstian",
      select: "name email college contactNumber",
    });

    let searchData = Gstian.concat(NonGstian).sort((a, b) =>
      a.role.name.localeCompare(b.role.name)
    );

    let totalParticipants = await TmlRegistration.find({
      event: event._id,
      teamLeader: true,
    });
    let approvedParticipants = totalParticipants.filter(
      (item) => item.isApprove === "Approved"
    );
    let unapprovedParticipants = totalParticipants.filter(
      (item) => item.isApprove === "Unapproved"
    );
    let unapprovedPayment = 0;
    for (let i = 0; i < unapprovedParticipants.length; i++) {
      unapprovedPayment += unapprovedParticipants[i].paidAmount;
    }

    let gstian = [];
    let nonGstian = [];
    if (event.isGroupEvent) {
      for (let i = 0; i < Gstian.length; i++) {
        let team = await TmlRegistration.find({
          teamId: Gstian[i].teamId,
        }).populate({
          path: "role",
          model: "User",
          select: "name email",
          populate: {
            path: "role",
            model: "Student",
            select: "contactNumber",
          },
        });
        gstian.push(team);
      }
      for (let i = 0; i < NonGstian.length; i++) {
        let team = await TmlRegistration.find({
          teamId: NonGstian[i].teamId,
        }).populate({
          path: "role",
          model: "NonGstian",
          select: "name email college contactNumber",
        });
        nonGstian.push(team);
      }
      // for (let i = 0; i < approvedParticipants.length; i++) {
      //   let team = await TmlRegistration.find({ teamId: approvedParticipants[i].teamId });
      //   approved.push(team);
      // }
      // for (let i = 0; i < unapprovedParticipants.length; i++) {
      //   let team = await TmlRegistration.find({ teamId : unapprovedParticipants[i].teamId });
      //   unapproved.push(team);
      // }
      searchData = gstian.concat(nonGstian);
    }
    if (email && !event.isGroupEvent) {
      searchData = searchData.filter((item) =>
        item.role.email.toLowerCase().includes(email)
      );
    } else if (email && event.isGroupEvent) {
      searchData = searchData.filter((item) =>
        item[0].role.email.toLowerCase().includes(email)
      );
    }

    if (searchData) {
      let totalPage = Math.ceil(searchData.length / limit);
      searchData = searchData.slice(startIndex, page * limit);
      response.success = true;
      response.data.totalPage = totalPage;
      response.data.totalParticipants = totalParticipants.length;
      response.data.approvedParticipants = approvedParticipants.length;
      response.data.unapprovedPayment = unapprovedPayment;
      response.data.event = event;
      response.data.searchData = searchData;
      response.errMessage = undefined;
    } else {
      response.message = "No results found";
    }
    return res.status(200).json(response);
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    console.log(response.errMessage);
    res.status(400).json(response);
  }
};

module.exports.checkRegistration = async (req, res) => {
  let { slug } = req.params;
  const id = req.user.userId;
  let response = {
    success: false,
    data: false,
    message: "",
    errMessage: "",
  };
  try {
    let event = await Events.findOne({ slug: slug });
    if (event) {
      let result = await TmlRegistration.findOne({
        role: id,
        event: event._id,
      });
      if (result) {
        response.success = true;
        response.data = true;
        response.message = "Already Registered";
        return res.status(200).json(response);
      } else {
        response.data = false;
        response.message = "Not Registered";
        return res.status(200).json(response);
      }
    } else {
      response.message = "Event not found";
      return res.status(400).json(response);
    }
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};

module.exports.uploadExcel = async (req, res) => {
  let response = { success: false, message: "" };

  if (!req.file) {
    response.message = "Please upload excel sheet";
    return res.status(400).json(response);
  }

  if (req.file) {
    if (req.file.originalName != "") {
      if (process.env.NODE_ENV == "prod")
        file = process.env.APP_URL + "/leaderboard/" + req.file.filename;
      if (process.env.NODE_ENV == "test")
        file = process.env.APP_TEST_URL + "/leaderboard/" + req.file.filename;
      if (process.env.NODE_ENV == "dev")
        file = process.env.APP_DEV_URL + "/leaderboard/" + req.file.filename;
    }
  }

  const filePath = path.join("./public/leaderboard" + req.file.filename);
  const workbook = XLSX.readFile(req.file.path);
  const sheetName = workbook.SheetNames;
  const worksheet = workbook.Sheets[sheetName[0]];
  const data = XLSX.utils.sheet_to_json(worksheet, { raw: false });
  const leaderboard = JSON.stringify(data, null, 2);

  try {
    let sportsTeam = await User.findOne({ name: "Sports Team" });
    if (!sportsTeam) {
      response.success = true;
      response.message = "Unauthorized user";
      return res.status(200).json(response);
    } else {
      const scorePath = "./public/leaderboard/leaderboard.json";

      fs.writeFile(scorePath, leaderboard, (err) => {
        if (err) {
          response.message = "Something went wrong!";
          response.errMessage = err.message;
          res.status(400).json(response);
        } else {
          response.success = true;
          response.message = "File uploaded successfully";
          return res.status(200).json(response);
        }
      });
    }
  } catch {
    response.success = false;
    response.message =
      "Please try again, there was some error in uploading the file";
    return res.status(400).json(response);
  }
};

module.exports.getLeaderboard = async (req, res) => {
  let response = {
    success: false,
    data: "",
    message: "",
    errMessage: "",
  };

  try {
    const scorePath = "./public/leaderboard/leaderboard.json";

    fs.readFile(scorePath, (err, data) => {
      if (err) {
        response.message = "Something went wrong!";
        response.errMessage = err.message;
        res.status(400).json(response);
      } else {
        const score = JSON.parse(data);
        const leaderboard = score.sort((a, b) =>
          a["points"] * 1 > b["points"] * 1
            ? -1
            : b["points"] * 1 > a["points"] * 1
              ? 1
              : 0
        );

        if (leaderboard) {
          response.success = true;
          response.data = leaderboard;
          res.status(200).json(response);
        }
      }
    });
  } catch (err) {
    response.message = "Something went wrong error!";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};

module.exports.gstianUnRegistration = async (req, res) => {
  let response = {
    success: false,
    message: "",
  };
  const { id } = req.params;
  const eventId = req.tmlEventId;
  const registration = await TmlRegistration.findOne({
    _id: id,
    event: eventId,
    paymentStatus: "Pending",
  });
  if (registration.teamId) {
    TmlRegistration.deleteMany({
      // _id: id,
      teamId: registration.teamId,
      event: eventId,
      paymentStatus: "Pending",
    })
      .then((result) => {
        if (result) {
          response.success = true;
          response.message = "User unregistered successfully";
          return res.status(200).json(response);
        } else {
          response.message = "Something went wrong please try again";
          return res.status(200).json(response);
        }
      })
      .catch((err) => {
        response.message = "Something went wrong please try again";
        response.errMessage = err.message;
        return res.status(400).json(response);
      });
  } else {
    TmlRegistration.findOneAndDelete({
      _id: id,
      event: eventId,
      paymentStatus: "Pending",
    })
      .then((result) => {
        if (result) {
          response.success = true;
          response.message = "User unregistered successfully";
          return res.status(200).json(response);
        } else {
          response.message = "Something went wrong please try again";
          return res.status(200).json(response);
        }
      })
      .catch((err) => {
        response.message = "Something went wrong please try again";
        response.errMessage = err.message;
        return res.status(400).json(response);
      });
  }
};

module.exports.downloadEventHeadData = async (req, res) => {
  let response = { success: false, message: "" };
  const { slug } = req.params;

  try {
    let event = await Events.findOne({ slug })
      .select("name slug fee")
      .populate({ path: "createdBy", model: "User", select: "name" })
      .populate({
        path: "createdBy",
        populate: { path: "role", model: "Team", select: "slug" },
      });

    let Gstian = await TmlRegistration.find({
      $and: [{ roleModel: "Student", event: event._id }],
    }).populate({
      path: "role",
      model: "User",
      select: "name email",
      populate: {
        path: "role",
        model: "Student",
        select: "contactNumber prn",
      },
    });

    let NonGstian = await TmlRegistration.find({
      $and: [{ roleModel: "NonGstian", event: event._id }],
    }).populate({
      path: "role",
      model: "NonGstian",
      select: "name email college contactNumber",
    });

    const result = [...Gstian, ...NonGstian];

    if (result) {
      const output = `${event.name}.csv`;
      jsonexport(
        JSON.parse(
          JSON.stringify(result, [
            "role",
            "name",
            "contactNumber",
            "college",
            "role",
            "prn",
            "paymentStatus",
          ])
        ),
        {
          rename: [
            "PRN",
            "Name",
            "Status",
            "Gstian Contact No.",
            "College",
            "Non-gstian Contact no.",
          ],
          headers: [],
        },
        function (err, csv) {
          if (err) {
            return null;
          }
          fs.writeFileSync(output, csv);
        }
      );
      res.download(output, function (err) {
        if (err) {
          return null;
        }
        fs.unlinkSync(output);
      });
    }
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    return res.status(400).json(response);
  }
};
// new
module.exports.tmlEventDelete = async (req, res) => {
  const { slug } = req.params;
  const userId = req.user.userId;
  console.log(userId);
  let imageName;
  let checkOrganiser = true;
  let response = { success: false, message: "" };
  try {
    const event = await Event.findOne({ slug, createdBy: userId });
    console.log(event);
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
        if(fs.existsSync(imagepath)){
      fs.unlinkSync(imagepath);
      response.success = true;
      response.message = "Event deleted successfully";
      res.status(200).json(response);
        }
    } else {
      response.message = "Event not found, please try again l";
      return res.status(400).json(response);
    }
  } catch (error) {
    console.log(error, "error");
    response.message = "Event not deleted , please try again";
    response.errMessage = error.message;
    return res.status(400).json(response);
  }
};

module.exports.groupRegistration = async (req, res) => {
  const { slug } = req.query;
  const groupId = mongoose.Types.ObjectId();
  const { members } = req.body;
  let response = { success: false, message: "", errMessage: "" };
  let registration;
  let event = await Events.findOne({ slug: slug, isGroupEvent: true }).select(
    "name image createdBy fee"
  );

  try {
    if (event) {
      for (let i = 0; i < event.numberOfParticipant; i++) {
        if (!members.members[i].email) {
          response.message = "Please enter email";
          return res.status(400).json(response);
        }
        let user = await User.findOne({ email: members.members[i].email });
        if (!user) {
          response.message = "One of the user not found";
          return res.status(400).json(response);
        }
      }

      for (let i = 0; i < members.members.length; i++) {
        let user = await User.findOne({ email: members.members[i].email });
        // .then(async (data) => {
        if (user) {
          let student = await Student.findOne({ createdBy: user._id });
          if (i == 0) {
            if (event.fee === "Free") {
              registration = new TmlRegistration({
                role: user._id,
                roleModel: student.roleModel,
                event: event._id,
                paymentStatus: "Paid",
                isApprove: "Approved",
                teamId: groupId,
                teamLeader: true,
              });
              await registration.save();
            } else {
              registration = new TmlRegistration({
                role: user._id,
                roleModel: student.roleModel,
                event: event._id,
                teamId: groupId,
                teamLeader: true,
              });
              await registration.save();
            }
          } else {
            if (event.fee === "Free") {
              registration = new TmlRegistration({
                role: user._id,
                roleModel: student.roleModel,
                event: event._id,
                paymentStatus: "Paid",
                isApprove: "Approved",
                teamId: groupId,
                teamLeader: false,
              });
              let participants = await registration.save();
              if (participants) {
                response.success = true;
                response.message = "Registered successfully";
                return res.status(200).json(response);
              } else {
                response.message = "Failed to register, please try again";
                return res.status(400).json(response);
              }
            } else {
              registration = new TmlRegistration({
                role: user._id,
                roleModel: student.roleModel,
                event: event._id,
                teamId: groupId,
                teamLeader: false,
              });
              let participants = await registration.save();
            }
          }
        } else {
          response.message = "User not found, please try again";
          return res.status(400).json(response);
        }
      }
      response.success = true;
      response.message = "Team Registration Successful";
      return res.status(200).json(response);
    }
  } catch (err) {
    response.errMessage = err.message;
    response.message = "Failed to register, please try again";
    return res.status(400).json(response);
  }
};

module.exports.nonGstianGroupRegistration = async (req, res) => {
  const { slug } = req.query;
  const groupId = mongoose.Types.ObjectId();
  const { members } = req.body;
  let response = { success: false, message: "", errMessage: "" };
  let registration;
  let event = await Events.findOne({ slug: slug, isGroupEvent: true }).select(
    "name image createdBy fee"
  );
  const validateEmail = (url) => {
    let pattern = /^[a-zA-Z0-9_.+-]+@[a-zA-Z]+\.[a-zA-Z]+$/;
    return pattern.test(url);
  };
  try {
    if (event) {
      for (let i = 0; i < members.members.length; i++) {
        const event = await Event.findOne({ slug });
        if (!event) {
          response.message = "PLease enter a valid event";
          return res.send(400).json(response);
        } else {
          if (!members.members[i].name) {
            response.message = "Please enter a name";
            return res.status(400).json(response);
          } else if (!members.members[i].email) {
            response.message = "Please enter an email";
            return res.status(400).json(response);
          } else if (!validateEmail(members.members[i].email)){
            response.message = "Please enter a valid email";
            return res.status(400).json(response);
          } else if (!members.members[i].college) {
            response.message = "Please enter a college name";
            return res.status(400).json(response);
          } else if (
            !members.members[i].contactNumber ||
            members.members[i].contactNumber.length !== 10
          ) {
            response.message = "Please enter a contact number";
            return res.status(400).json(response);
          }
        }
      }
      for (let i = 0; i < members.members.length; i++) {
        const event = await Event.findOne({ slug });
        if (!event) {
          response.message = "PLease enter a valid event";
          return res.send(400).json(response);
        } else {
          let name = members.members[i].name;
          let email = members.members[i].email;
          let contactNumber = members.members[i].contactNumber;
          let college = members.members[i].college;
          let nonGstian = new NonGstian({
            name,
            email,
            contactNumber,
            college,
          });
          let nonGstianData = await nonGstian.save();

          if (i == 0) {
            if (event.fee === "Free") {
              registration = new TmlRegistration({
                role: nonGstianData._id,
                roleModel: "NonGstian",
                event: event._id,
                paymentStatus: "Paid",
                isApprove: "Approved",
                teamId: groupId,
                teamLeader: true,
              });
              await registration.save();
            } else {
              registration = new TmlRegistration({
                role: nonGstianData._id,
                roleModel: "NonGstian",
                event: event._id,
                teamId: groupId,
                teamLeader: true,
              });
              await registration.save();
            }
          } else {
            if (event.fee === "Free") {
              registration = new TmlRegistration({
                role: nonGstianData._id,
                roleModel: "NonGstian",
                event: event._id,
                paymentStatus: "Paid",
                isApprove: "Approved",
                teamId: groupId,
                teamLeader: false,
              });
              await registration.save();
            } else {
              let registration = new TmlRegistration({
                role: nonGstianData._id,
                roleModel: "NonGstian",
                event: event._id,
                teamId: groupId,
                teamLeader: false,
              });
              await registration.save();
            }
          }
        }
      }
      response.success = true;
      response.message = "Team Registration Successful";
      return res.status(200).json(response);
    }
  } catch (err) {
    response.errMessage = err.message;
    response.message = "Failed to register, please try again";
    return res.status(400).json(response);
  }
};
