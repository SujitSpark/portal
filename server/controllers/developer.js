const mongoose = require("mongoose");
const { nanoid } = require("nanoid");
const Team = require("../models/Team");
const User = require("../models/User");
const Developers = require("../models/Developers");
const slugify = require("slugify");
const Events = require("../models/Events");
const CoreMembers = require("../models/CoreMembers");
const Student = require("../models/Student");

module.exports.teamRegistration = async (req, res) => {
  const _id = mongoose.Types.ObjectId();
  let randomString = nanoid(5);
  let response = {
    success: false,
    message: "",
  };
  const { name, email } = req.body;

  function validateEduId(url) {
    let pattern = /^[a-zA-Z0-9._%+-]+@gst\.edu\.in$/;
    return pattern.test(url);
  }

  function validateGstId(url) {
    let pattern = /^[a-zA-Z0-9._%+-]+@gst\.sies\.edu\.in$/;
    return pattern.test(url);
  }

  if (!name) {
    response.message = "Please enter the team name";
    return res.status(400).json(response);
  }
  // } else if (!validateEduId(email) && !validateGstId(email)) {
  //   response.message = "Please enter gst or edu id";
  //   return res.status(400).json(response);
  // }

  try {
    let team = new Team({
      createdBy: _id,
      body: null,
      socialProfile: { instagram: null, facebook: null, linkedin: null },
      slug: randomString + "-" + slugify(name, { lower: true }),
    });
    const role = await team.save();
    let user = new User({
      _id,
      name,
      email,
      role: role._id,
      roleModel: "Team",
      profile: null,
    });
    const data = await user.save();
    if (data && role) {
      response.success = true;
      response.message = "Team registered successfully";
      res.status(201).json(response);
    } else {
      response.message = "Registration failed, please try again ";
      res.status(400).json(response);
    }
  } catch (error) {
    response.errMessage = error.message;
    response.message = "Registration failed, please try again";
    res.status(400).json(response);
  }
};

module.exports.roleRegistration = async (req, res) => {
  const _id = mongoose.Types.ObjectId();
  let roleArray = ["Council", "Railway", "RegDesk", "AlumniAdmin", "Faculty1", "Faculty2", "Faculty3", "Faculty4"];
  let response = {
    success: false,
    message: "",
  };
  const { name, email, role, facultyRole } = req.body;

  if (!name) {
    response.message = "Please enter the name";
    return res.status(400).json(response);
  } else if (!email) {
    response.message = "Please enter the email";
    return res.status(400).json(response);
  } else if (!role || !roleArray.includes(role)) {
    response.message = "Please enter the valid role";
    return res.status(400).json(response);
  }

  if (role === "Faculty") {
    if (!facultyRole || !["vilas", "smita", "viji", "principal"].includes(facultyRole)) {
      response.message = "Please provide valid facultyRole (vilas, smita, viji, or principal)";
      return res.status(400).json(response);
    }
  }

  try {
    let user = new User({
      _id,
      name,
      email,
      roleModel: role,
      facultyRole: facultyRole || null,
      profile: null,
    });
    const data = await user.save();
    if (data) {
      response.success = true;
      response.message = `${role} registered successfully`;
      res.status(201).json(response);
    } else {
      response.message = "Registration failed, please try again ";
      res.status(400).json(response);
    }
  } catch (error) {
    response.errMessage = error.message;
    response.message = "Registration failed, please try again";
    res.status(400).json(response);
  }
};

module.exports.addDevelopers = async (req, res) => {
  const { email, position, year } = req.body;
  try {
    const user = await User.findOne({ email });
    if (user) {
      const developer = new Developers({
        user: user._id,
        position,
        year,
      });
      const data = await developer.save();
      if (data) {
        return res.status(201).json({
          success: true,
          message: "Developer added successfully",
        });
      } else {
        return res.status(400).json({
          success: false,
          message: "Developer not added",
        });
      }
    } else {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Developer not added",
    });
  }
};

module.exports.deleteDevelopers = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    await Developers.findOneAndDelete({ user: user._id });
    return res.status(201).json({
      success: true,
      message: "Developer deleted successfully",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Developer not deleted",
    });
  }
};

module.exports.getDevelopers = async (req, res) => {
  try {
    const { year } = req.query;
    let response = {
      success: false,
      message: "",
      data: {
        srWebDevelopers: [],
        jrWebDevelopers: [],
        srAppDevelopers: [],
        jrAppDevelopers: [],
        srDesigners: [],
        jrDesigners: [],
      },
    };
    const developer = await Developers.find({})
      .populate({
        path: "user",
        select: "name email role profile",
        populate: {
          path: "role",
          model: "Student",
          select: "socialProfile slug",
        },
      })
      .select("_id user position year");
    if (developer) {
      response.success = true;
      response.message = "Developers fetched successfully";
      response.data.srWebDevelopers = developer.filter((item) => {
        return item.position === "Sr. Web Developer" && item.year === year;
      });
      response.data.jrWebDevelopers = developer.filter((item) => {
        return item.position === "Jr. Web Developer" && item.year === year;
      });
      response.data.srAppDevelopers = developer.filter((item) => {
        return item.position === "Sr. App Developer" && item.year === year;
      });
      response.data.jrAppDevelopers = developer.filter((item) => {
        return item.position === "Jr. App Developer" && item.year === year;
      });
      response.data.srDesigners = developer.filter((item) => {
        return item.position === "Sr. UI/UX Designer" && item.year === year;
      });
      response.data.jrDesigners = developer.filter((item) => {
        return item.position === "Jr. UI/UX Designer" && item.year === year;
      });
    } else {
      response.message = "Developers not fetched";
    }
    return res.status(200).json(response);
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Developers not fetched",
    });
  }
};

module.exports.addCoreMember = async (req, res) => {
  const { email, position, year, displayPosition } = req.body;
  try {
    const user = await User.findOne({ email });
    if (user) {
      const members = new CoreMembers({
        user: user._id,
        position,
        year,
        displayPosition,
      });
      const data = await members.save();

      if (data) {
        return res.status(201).json({
          success: true,
          message: "Member added successfully",
        });
      } else {
        return res.status(400).json({
          success: false,
          message: "Member not added",
        });
      }
    } else {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "User not added",
    });
  }
};

module.exports.deleteCoreMember = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    await CoreMembers.findOneAndDelete({ user: user._id });
    return res.status(201).json({
      success: true,
      message: "Member deleted successfully",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Member not deleted",
    });
  }
};

module.exports.getCoreMembers = async (req, res) => {
  const { year } = req.query;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 8;
  const startIndex = page == 1 ? 0 : (page - 1) * limit - 1;
  let response = {
    success: false,
    message: "",
    data: {},
    totalPages: "",
  };
  let promises = [];
  promises.push(
    CoreMembers.find({ year: year })
      .populate({
        path: "user",
        select: "name email role profile",
        populate: {
          path: "role",
          model: "Student",
          select: "socialProfile slug",
        },
      })
      .select("_id user position year displayPosition")
      .sort({ displayPosition: 1 })
      .limit(limit)
      .skip(startIndex)
  );

  promises.push(CoreMembers.countDocuments({ year: year }));

  Promise.all(promises)
    .then(([data, totalPages]) => {
      if (data && totalPages) {
        response.success = true;
        response.message = "Members fetched successfully";
        response.data = data;
        response.totalPages = Math.ceil(totalPages / limit);
        return res.status(200).json(response);
      } else {
        response.success = false;
        response.message = "Members not found";
        return res.status(400).json(response);
      }
    })
    .catch((err) => {
      response.message = "Members not fetched";
      response.errMessage = err.message;
      return res.status(400).json(response);
    });
};

// module.exports.portal = async (req, res) => {
//   try {
//     let team = await Team.find();
//     for (let i = 0; i < team.length; i++) {
//       await Team.findOneAndUpdate(
//         { _id: team[i]._id },
//         {
//           $set: { backcover: team[i].backcover.replace("portalapi", "portal") },
//         }
//       );
//     }
//   } catch (error) {
//     console.log(error);
//   }
// };

// module.exports.portal = async (req, res) => {
//   try {

//     let team = await Team.find();
//     for (let i = 0; i < team.length; i++) {
//       let newgallery = [];
//       for (let j = 0; j < team[i].gallery.length; j++) {
//         newgallery.push(team[i].gallery[j].replace("portalapi", "portal"));
//       }
//       await Team.findOneAndUpdate(
//         { _id: team[i]._id },
//         {
//           $set: { gallery: newgallery },
//         }
//       );
//     }
//     return res.status(200).json("Doneeeee :)");
//   } catch (error) {
//     console.log(error);
//   }
// };

// module.exports.portal = async (req, res) => {
//   try {
//     let user = await User.find({ profile: { $exists: true, $ne: null } });
//     for (let i = 0; i < user.length; i++) {
//       await User.findOneAndUpdate(
//         { _id: user[i]._id },
//         {
//           $set: { profile: user[i].profile.replace("portalapi", "portal") },
//         }
//       );
//     }
//     return res.status(200).json("Doneeeee :)");
//   } catch (error) {
//     console.log(error);
//   }
// };

// module.exports.portal = async (req, res) => {
//   try {
//     let event = await Events.find();
//     for (let i = 0; i < event.length; i++) {
//       await Events.findOneAndUpdate(
//         { _id: event[i]._id },
//         {
//           $set: { image: event[i].image.replace("portalapi", "portal") },
//         }
//       );
//     }
//     return res.status(200).json("Doneeeee :)");
//   } catch (error) {
//     console.log(error);
//   }
// };

// module.exports.portal = async (req, res) => {
//   try {
//     let student = await User.find({ roleModel: "Student", isEventHead: true });
//     for (let i = 0; i < student.length; i++) {
//       await User.findOneAndUpdate(
//         { _id: student[i]._id },
//         {
//           $set: { isEventHead: false },
//         }
//       ).then(async (data) => {
//         console.log(data);
//         await Student.findOneAndUpdate(
//           { createdBy: student[i]._id },
//           { $unset: { tmlEventId: "" } }
//         );
//       });
//     }
//     return res.status(200).json("Doneeeee :)");
//   } catch (error) {
//     console.log(error);
//   }
// };

// module.exports.deleteAllTMLEvents = async (req, res) => {
//   try {
//     const allTMLEvents = await Events.find({ fest: "TML" });
//     for (let i = 0; i < allTMLEvents.length; i++) {
//       await Events.findOneAndDelete({ _id: allTMLEvents[i]._id });
//     }
//   } catch (err) {
//     console.log(err);
//   }
// }
