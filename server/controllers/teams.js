const Team = require("../models/Team");
const User = require("../models/User");
const Student = require("../models/Student");
const Events = require("../models/Events");
const path = require("path");
const fs = require("fs");
const createDOMPurify = require("dompurify");
const { JSDOM } = require("jsdom");
const DOMPurify = createDOMPurify(new JSDOM("").window);

module.exports.getTeam = async (req, res) => {
  const { slug } = req.params;
  const { year } = req.query;
  let response = {
    success: false,
    message: "",
    errMessage: "",
    data: {
      team: "",
      upcomingEvents: "",
      recentEvents: "",
      totalPage: "",
      totalMember: "",
    },
  };
  const today = new Date();
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 8;
  const startIndex = (page - 1) * limit;

  try {
    let team = await Team.findOne({ slug }).populate([
      { path: "createdBy", select: "name email profile" },
      {
        path: "teamMember.member",
        select: "name email profile role",
        populate: {
          path: "role",
          model: "Student",
          select: "name slug socialProfile",
        },
      },
    ]);

    let teamId = team.createdBy._id;

    let upcomingEvents = await Events.find({
      "eventDates.startDate": { $gte: today.toDateString() },
      createdBy: teamId,
    })
      .sort({ "eventDates.startDate": 1 })
      .select("name eventDates.startDate image slug");

    let recentEvents = await Events.find({
      "eventDates.startDate": { $lt: today.toDateString() },
      createdBy: teamId,
    })
      .sort({ "eventDates.startDate": -1 })
      .limit(limit)
      .skip(startIndex)
      .select("name eventDates.startDate image slug");

    let totalPage = await Events.countDocuments({
      "eventDates.startDate": { $lt: today.toDateString() },
      createdBy: teamId,
    });

    let currentTeamMembers = team.teamMember
      .filter((item) => item.year == team.currentYear)
      .sort((a, b) => a.displayPosition - b.displayPosition);

    team.teamMember = team.teamMember
      .filter((item) => item.year == year)
      .sort((a, b) => a.displayPosition - b.displayPosition);

    if (upcomingEvents || (recentEvents && totalPage)) {
      response.success = true;
      response.message = "Success Message";
      response.errMessage = undefined;
      response.data.team = team;
      response.data.upcomingEvents = upcomingEvents;
      response.data.recentEvents = recentEvents;
      response.data.currentTeamMembers = currentTeamMembers;
      response.data.totalMember = currentTeamMembers.length;
      response.data.totalPage = Math.ceil(totalPage / limit);
      return res.status(200).json(response);
    } else {
      response.message = "Something went wrong";
      return res.status(400).json(response);
    }
  } catch (err) {
    response.message = "Something went wrong";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};

module.exports.teamUpdate = async (req, res, next) => {
  let response = { success: false, message: "", errMessage: "" };
  let profile, backcover;
  try {
    const id = req.user.userId;
    const { slug } = req.params;
    const unlink = () => {
      if (req.files.backcover) fs.unlinkSync(req.files.backcover[0].path);
      if (req.files.profile) fs.unlinkSync(req.files.profile[0].path);
      if (req.files.gallery) {
        for (i = 0; i < req.files.gallery.length; i++) {
          fs.unlinkSync(req.files.gallery[i].path);
        }
      }
    };

    const user = await User.findOne({ _id: id }).populate({
      path: "role",
      select: "gallery",
    });

    if (user.roleModel == "Team") {
      let {
        body,
        instagram,
        facebook,
        linkedin,
        oldBackcover,
        oldGallery,
        oldProfile,
        currentYear,
      } = req.body;

      oldGallery = JSON.parse(oldGallery);

      if (!body) {
        response.message = "Please tell us something about your team";
        unlink();
        return res.status(400).json(response);
      }

      if (instagram) {
        if (
          !instagram.match(
            new RegExp(
              /(https?:\/\/)?(www\.)?instagram\.com\/[A-Za-z0-9_.]{1,30}\/?/g
            )
          )
        ) {
          response.message = "Please provide a valid Instagram link";
          unlink();
          return res.status(400).json(response);
        }
      }
      if (facebook) {
        if (
          !facebook.match(
            new RegExp(
              /^(http\:\/\/|https\:\/\/)?(?:www\.)?facebook\.com\/(?:(?:\w\.)*#!\/)?(?:pages\/)?(?:[\w\-\.]*\/)*([\w\-\.]*)/i
            )
          )
        ) {
          response.message = "Please provide a valid Facebook link";
          unlink();
          return res.status(400).json(response);
        }
      }
      if (linkedin) {
        if (
          !linkedin.match(
            new RegExp(
              /^(http(s)?:\/\/)?([\w]+\.)?linkedin\.com\/(pub|in|profile|company)/g
            )
          )
        ) {
          response.message = "Please provide a valid Linkedin link";
          unlink();
          return res.status(400).json(response);
        }
      }

      if (req.files.profile) {
        if (process.env.NODE_ENV == "prod")
          profile =
            process.env.APP_URL +
            "/images/team/" +
            req.files.profile[0].filename;
        if (process.env.NODE_ENV == "test")
          profile =
            process.env.APP_TEST_URL +
            "/images/team/" +
            req.files.profile[0].filename;
        if (process.env.NODE_ENV == "dev")
          profile =
            process.env.APP_DEV_URL +
            "/images/team/" +
            req.files.profile[0].filename;
        if (oldProfile != "null") {
          let imageName = oldProfile.split("/");
          let imagePath =
            path.join(__dirname, "../public/images/team/") +
            imageName[imageName.length - 1];
            if(fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath);
            }
        }
      }

      if (req.files.backcover) {
        if (process.env.NODE_ENV == "prod")
          backcover =
            process.env.APP_URL +
            "/images/team/" +
            req.files.backcover[0].filename;
        if (process.env.NODE_ENV == "test")
          backcover =
            process.env.APP_TEST_URL +
            "/images/team/" +
            req.files.backcover[0].filename;
        if (process.env.NODE_ENV == "dev")
          backcover =
            process.env.APP_DEV_URL +
            "/images/team/" +
            req.files.backcover[0].filename;
        if (oldBackcover != "null") {
          let imageName = oldBackcover.split("/");
          if (imageName[imageName.length - 1] !== "cover.jpg") {
            let imagePath =
              path.join(__dirname, "../public/images/team/") +
              imageName[imageName.length - 1];
              if(fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
              }
          }
        }
      }

      let imageGallery = new Array();

      if (oldGallery) imageGallery = [...oldGallery];

      if (req.files.gallery) {
        let temp = "";
        for (i = 0; i < req.files.gallery.length; i++) {
          if (req.files.gallery[i].filename) {
            if (process.env.NODE_ENV == "prod")
              temp =
                process.env.APP_URL +
                "/images/team/" +
                req.files.gallery[i].filename;
            if (process.env.NODE_ENV == "test")
              temp =
                process.env.APP_TEST_URL +
                "/images/team/" +
                req.files.gallery[i].filename;
            if (process.env.NODE_ENV == "dev")
              temp =
                process.env.APP_DEV_URL +
                "/images/team/" +
                req.files.gallery[i].filename;
            imageGallery.push(temp);
          }
        }
      }

      const updatedTeam = {
        backcover,
        gallery: imageGallery,
        body: DOMPurify.sanitize(body),
        socialProfile: {
          instagram: instagram || null,
          facebook: facebook || null,
          linkedin: linkedin || null,
        },
        currentYear,
      };

      const team = await Team.findOneAndUpdate(
        { createdBy: id, slug: slug },
        { $set: updatedTeam },
        { new: true }
      );
      if (!team) {
        response.message = "Not Authorized";
        return res.status(401).json(response);
      }

      await User.findOneAndUpdate(
        { _id: id },
        { $set: { profile } },
        { new: true }
      );

      if (oldGallery) {
        for (let i = 0; i < user.role.gallery.length; i++) {
          if (!oldGallery.includes(user.role.gallery[i])) {
            let imageName = user.role.gallery[i].split("/");
            let imagePath =
              path.join(__dirname, "../public/images/team/") +
              imageName[imageName.length - 1];
              if(fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
              }
          }
        }
      }

      response.success = true;
      response.errMessage = undefined;
      response.message = "Team's info updated successfully.";
      return res.status(201).json(response);
      // return next();
    } else {
      response.message = "Not a team";
      return res.status(400).json(response);
    }
  } catch (err) {
    if (req.files.backcover) fs.unlinkSync(req.files.backcover[0].path);
    if (req.files.profile) fs.unlinkSync(req.files.profile[0].path);
    if (req.files.gallery) {
      for (i = 0; i < req.files.gallery.length; i++) {
        fs.unlinkSync(req.files.gallery[i].path);
      }
    }
    response.errMessage = err.message;
    response.message = "Something went wrong. Please try again.";
    return res.status(400).json(response);
  }
};

module.exports.getAllTeam = async (req, res) => {
  let { searchField } = req.query;
  if (!searchField) searchField = "";
  let page = parseInt(req.query.page) || 1;
  let limit = parseInt(req.query.limit) || 8;
  const startIndex = (page - 1) * limit;
  let response = {
    success: false,
    errMessage: "",
    message: "",
    data: { searchData: "", totalPage: "" },
  };
  let promises = [];
  const regex = new RegExp(searchField, 'i'); 

  promises.push(
    User.find({
      name: regex,
      roleModel: "Team",
    })
      .populate([
        {
          path: "role",
          select: "backcover body teamMember slug socialProfile",
        },
      ])
      .limit(limit)
      .skip(startIndex)
      .sort({ name: 1 })
  );

  promises.push(
    User.countDocuments({
      name: regex,
      roleModel: "Team",
    })
  );

  Promise.all(promises)
    .then(([searchData, totalPage]) => {
      if (!(searchData == "")) {
        totalPage = Math.ceil(totalPage / limit);
        response.success = true;
        response.data.totalPage = totalPage;
        response.data.searchData = searchData;
        response.errMessage = undefined;
        return res.status(200).json(response);
      } else {
        return res.status(200).json("No results found");
      }
    })
    .catch((err) => {
      response.message = "Something went wrong. Please try again.";
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};

module.exports.addTeamMember = async (req, res) => {
  const { slug } = req.params;
  const id = req.user.userId;
  let response = { success: false, message: "" };

  try {
    const { member, position, displayPosition, year } = req.body;
    const validateEduId = (url) => {
      let pattern = /^[a-zA-Z0-9._%+-]+@gst\.sies\.edu\.in$/;
      return pattern.test(url);
    };

    const validateGstId = (url) => {
      let pattern = /^[a-zA-Z0-9._%+-]+@siesgst\.ac\.in$/;
      return pattern.test(url);
    };
    if (!validateEduId(member) && !validateGstId(member)) {
      response.message = "Please enter member's gst or edu email id";
      return res.status(400).json(response);
    }
    if (!position) {
      response.message = "Please enter member's position";
      return res.status(400).json(response);
    }
    const user = await User.findOne({ email: member });
    if (!user) {
      response.message = `${member} is not registered with portal`;
      return res.status(400).json(response);
    }

    if (user.roleModel == "Team") {
      response.message = "Enter student's email id";
      return res.status(400).json(response);
    }

    const auth = await Team.findOne({
      slug: slug,
      createdBy: id,
    });
    if (!auth) {
      response.message = "Not Authorized";
      return res.status(401).json(response);
    }

    // const team = await Team.findOneAndUpdate(
    //   {
    //     slug: slug,
    //     createdBy: id,
    //     $or: [
    //       { "teamMember.member": { $ne: user._id } },
    //       { "teamMember.year": { $ne: year } },
    //     ],
    //   },
    //   {
    //     $push: {
    //       teamMember: {
    //         year: year,
    //         member: user._id,
    //         position: position,
    //         displayPosition: parseInt(displayPosition),
    //       },
    //     },
    //   }
    // );

    let team = await Team.findOne({ slug: slug, createdBy: id });
    team = team.teamMember.filter((item) => {
      return (
        JSON.stringify(item.member) === JSON.stringify(user._id) &&
        item.year === year
      );
    });
    if (team.length === 0) {
      await Team.findOneAndUpdate(
        {
          slug: slug,
          createdBy: id,
        },
        {
          $push: {
            teamMember: {
              year: year,
              member: user._id,
              position: position,
              displayPosition: parseInt(displayPosition),
            },
          },
        }
      );
    } else {
      response.message = `${member} is already added`;
      return res.status(400).json(response);
    }

    await Student.findOneAndUpdate(
      { createdBy: user._id, "teamMember.year": year },
      { $push: { teams: { teamName: id, position: position, year: year } } }
    );

    response.success = true;
    response.message = "Team Member Added Successfully";
    return res.status(201).json(response);
  } catch (err) {
    response.message = "Please try again , failed to add team member";
    response.errMessage = err.message;
    return res.status(400).json(response);
  }
};

module.exports.deleteTeamMember = async (req, res) => {
  const { slug } = req.params;
  const userId = req.user.userId;
  let response = { success: false, message: "" };
  try {
    const { id, year, position } = req.body;
    const team = await Team.findOneAndUpdate(
      { createdBy: userId, slug: slug },
      { $pull: { teamMember: { member: id, year: year } } }
    );
    if (!team) {
      response.message = "Not Authorized";
      return res.status(401).json(response);
    }
    await Student.findOneAndUpdate(
      { createdBy: id },
      { $pull: { teams: { teamName: userId, year: year } } }
    );
    await Student.findOneAndUpdate(
      { createdBy: id, currentPosition: position },
      { $set: { currentPosition: null } }
    );
    response.success = true;
    response.message = "Team Member Deleted Successfully";
    return res.status(201).json(response);
  } catch (err) {
    response.message = "Please try again , failed to delete team member";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};

module.exports.updateTeamMember = async (req, res) => {
  const { slug } = req.params;
  const userId = req.user.userId;
  let response = { success: false, message: "" };
  try {
    const { member, position, displayPosition, year } = req.body;

    const team = await Team.findOneAndUpdate(
      { createdBy: userId, slug: slug },
      {
        $set: {
          "teamMember.$[elem]": {
            year,
            member: member._id,
            position,
            displayPosition,
          },
        },
      },
      {
        arrayFilters: [
          {
            $and: [
              { "elem.member": { $eq: member._id } },
              { "elem.year": { $eq: year } },
            ],
          },
        ],
      }
    );
    if (!team) {
      response.message = "Not Authorized";
      return res.status(401).json(response);
    }
    await Student.findOneAndUpdate(
      { createdBy: member._id },
      { $set: { "teams.$[elem]": { teamName: userId, position, year } } },
      {
        arrayFilters: [
          {
            $and: [
              { "elem.teamName": { $eq: userId } },
              { "elem.year": { $eq: year } },
            ],
          },
        ],
      }
    );
    response.success = true;
    response.message = "Team Member Updated Successfully";
    return res.status(201).json(response);
  } catch (err) {
    response.message = "Please try again , failed to update team member";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};
