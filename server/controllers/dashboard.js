const Event = require("../models/Events");
const Blogs = require("../models/Blog");
const Announcement = require("../models/Announcements");
const User = require("../models/User");

module.exports.getDashboard = async (req, res) => {
  const today = new Date();
  const id = req.user.userId;
  let promises = [];

  //total events
  promises.push(Event.countDocuments({ createdBy: id }));

  //total Blogs
  promises.push(Blogs.countDocuments({ createdBy: id }));

  //total Announcement
  promises.push(Announcement.countDocuments({ createdBy: id }));

  //upcoming event
  promises.push(
    Event.find({
      "eventDates.startDate": { $gte: today.toDateString() },
      createdBy: id,
    })
      .sort({ "eventDates.startDate": 1 })
      .select("slug name image eventDates.startDate ")
  );

  //recent event
  promises.push(
    Event.find({
      "eventDates.startDate": { $lt: today.toDateString() },
      createdBy: id,
    })
      .sort({ "eventDates.startDate": -1 })
      .select("slug name image eventDates.startDate description")
  );

  //recent announcement
  promises.push(
    Announcement.find({
      createdBy: id,
    }).select(" title body createdAt")
  );

  //recent event
  promises.push(
    User.findOne({
      _id: id,
    }).populate([
      {
        path: "role",
        model: "Team",
        select: "teamMember currentYear",
        populate: {
          path: "teamMember.member",
          model: "User",
          select: "profile",
        },
      },
    ])
  );

  Promise.all(promises)
    .then(
      ([
        totalEvent,
        totalBlog,
        totalAnnouncement,
        upcomingEvent,
        recentEvent,
        announcement,
        team,
      ]) => {
        let response = {
          success: false,
          data: {
            totalEvent: "",
            totalBlog: "",
            totalAnnouncement: "",
            totalMember: "",
            upcomingEvent: "",
            recentEvent: "",
            announcement: "",
            team: "",
          },
        };
        // team = JSON.stringify(team);
        // team = JSON.parse(team)
        // console.log(team)

        // team.teamMember = team.teamMember.filter(
        //   (item) => item.year == team.currentYear
        // );

        if (upcomingEvent || recentEvent) {
          response.success = true;
          response.data.upcomingEvent = upcomingEvent;
          response.data.recentEvent = recentEvent;
          response.data.announcement = announcement;
          response.data.totalEvent = totalEvent;
          response.data.totalBlog = totalBlog;
          response.data.totalMember = team.role.teamMember.length;
          response.data.totalAnnouncement = totalAnnouncement;
          response.data.team = team;
          return res.status(200).json(response);
        }
      }
    )
    .catch((err) => {
      let response = { success: false, message: "", errMessage: "" };
      response.message = "Something went wrong";
      response.errMessage = err.message;
      return res.status(400).json(response);
    });
};
