const Announcement = require("../models/Announcements");
const User = require("../models/User");
const Blog = require("../models/Blog");
const Query = require("../models/Query");
const Events = require("../models/Events");
const Student = require("../models/Student");
const Notification = require("../models/Notification");
const Railway = require("../models/RailwayConcession")
const axios = require('axios');

module.exports.createNotification = async (req, res) => {
  let response = { success: false, message: "", errMessage: "" };
  const appNotiServerKey = process.env.APP_NOTIFICATION_SERVER_KEY;
  try {
    const feature = req.query.feature;
    let Model;
    let appNotificationBody,  appNotificationUrl = "";

    switch (feature) {
      case "Announcement":
        Model = Announcement;
        appNotificationBody = "New Announcement";
        break;
      case "Blog":
        Model = Blog;
        appNotificationBody = "New Blog";
        break;
      case "Event":
        Model = Events;
        appNotificationBody = "New Event";
        break;
      case "Query":
        Model = Query;
        appNotificationBody = "New Query";
        break;
      case "ExpiredConcession":
          Model = Railway;
          appNotificationBody = "New Railway";
          break;
      case "AcceptedConcession":
          Model = Railway;
          appNotificationBody = "New Railway";
          break;
      default:
        throw new Error("Invalid Model");
    }
    // Query for the latest item
let latest 
    if (Model === Railway) {
      latest = await Model.findOne({}, {},
        { sort: { updatedAt: -1} 
      });
    }
    else {
       latest = await Model.findOne({}, {}, { sort: { createdAt: -1 } });
    }

    if (!latest) {
      response.message = "No recent items found";
      return res.status(400).json(response);
    }
    //for events
    if (Model === Events) {
      if (latest.name.length > 0) {
        latest.title = latest.name;
      }
    }

    //for query
    if (Model === Query) {

      if (latest.query.length > 0) {
        latest.title = latest.query;
      }
    }

    if (Model === Railway &&  feature=== "ExpiredConcession") {
      latest.title = " Your Railway Concession is about to expire"
    }

    if (Model === Railway && feature === "AcceptedConcession"){
      latest.title = "Your Railway Concession is Accepted "
    }

    let newNotification

    if (Model === Announcement) {
      appNotificationUrl = latest.image;
      newNotification = new Notification({
        title: latest.title,
        createdBy: latest.createdBy,
        type: feature,
        createdFor: latest.branch,
        notificationId: latest.slug
      });
    }

    else if (Model === Events || Blog) {
      appNotificationUrl = latest.image;
      newNotification = new Notification({
        title: latest.title,
        createdBy: latest.createdBy,
        type: feature,
        createdFor: "ALL",
        notificationId: latest.slug
      });
    }

    else if (Model === Query) {
      if (latest.images){
        appNotificationUrl = latest.images[0];
      }
      newNotification = new Notification({
        title: latest.title,
        createdBy: latest.createdBy,
        type: feature,
        createdFor: "ALL",
        notificationId: latest.slug
      });
    }


    else if (Model === Railway) {
      newNotification = new Notification({
        title: latest.title ,
        createdBy: latest.createdBy,
        type: feature,
      });
    }

    const headers = {
      "Content-Type": "application/json",
      "Authorization": `key=${appNotiServerKey}`
    };

    const data = {
      to: "/topics/all",
      notification: {
        title: latest.title,
        body: appNotificationBody,
        mutable_content: true,
        sound: "Tri-tone",
      },

      data: {
        url: appNotificationUrl,
        dl: "",
      },
    };

    // axios.post("https://fcm.googleapis.com/fcm/send", data, {
    //   headers: headers,
    // });

      const savedNotifications = await newNotification.save();
      if (savedNotifications) {
        response.success = true;
        response.message = "Notifications created successfully";
        response.savedNotification = savedNotifications;
        return res.status(201).json(response);
      } else {
        response.message = "Could not save notifications";
        return res.status(400).json(response);
      }
    
  } catch (err) {
    console.error("Error", err);
    response.errMessage = err.message;
    response.message = "Could not save notifications";
    return res.status(400).json(response);
  }
};

module.exports.getAllNotifications = async (req, res) => {
  let response = {
    success: false,
    data: { result: "", totalPage: "", unseenCount: "" , totalCount:"" },
    message: "",
    errMessage: "",
  };
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const startIndex = (page - 1) * limit;
    const currentTime = new Date();
    const oneWeekAgo = new Date(
      currentTime.getTime() - 7 * 24 * 60 * 60 * 1000
    );
    const seventyDays = new Date(
      currentTime.getTime() - 75* 24 * 60 * 60 * 1000
    );
    const ninetyDays = new Date(
      currentTime.getTime() - 90* 24 * 60 * 60 * 1000
    );
    let notifications;
    const id = req.user.userId;
// const id = "64d87f6cb8f19396246bf74e";
// const userRole = "Student"
    //for students
    if (req.user.role === "Student") {
      const allowedTypes = ["Announcement", "Query", "Blog", "Event" ];
      const student = await Student.findOne({ createdBy: id });
      try {
        const notification = await Notification.find({
          createdAt: { $gte: oneWeekAgo },
          type: { $in: allowedTypes },
          $or: [{ createdFor: "ALL" }, { createdFor: student.branch }],
        })
          .sort({ createdAt: -1 })
          .populate({ path: "createdBy", select: "name profile" });

         const expired = await Notification.find({
          createdAt: { $gte: ninetyDays , $lt : seventyDays },
            // type: "Railway",
            createdBy : id ,
            type : "ExpiredConcession"
          })
          .populate({ path: "createdBy", select: "name profile" });

         const accepted = await Notification.find({
            createdAt: { $gte: oneWeekAgo },
              // type: "Railway",
              createdBy : id ,
            type : "AcceptedConcession"
            })
            .populate({ path: "createdBy", select: "name profile" });

          notifications = [...notification , ...expired ,...accepted]
          notifications.sort((a, b) => b.createdAt - a.createdAt);

        const totalCount = notifications.length;
        let seenCount = 0;
        const seenNotification = notifications.map((notification) => {
          const check = notification.seenId.includes(id);
          if (check === true) {
            seenCount++;
          }
          return seenCount;
        });
        const unseenCount = totalCount - seenCount;
        response.data.unseenCount = unseenCount;
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    }
    //for alumni
    else if (req.user.role === "Alumni") {
      const allowedTypes = ["Query"];
      try {
        notifications = await Notification.find({
          createdAt: { $gte: oneWeekAgo },
          type: { $in: allowedTypes },
        })
          .sort({ createdAt: -1 })
          .populate({ path: "createdBy", select: "name profile" });

        const totalCount = notifications.length;
        let seenCount = 0;
        const seenNotification = notifications.map((notification) => {
          const check = notification.seenId.includes(id);
          if (check === true) {
            seenCount++;
          }
          return seenCount;
        });
        const unseenCount = totalCount - seenCount;
        response.data.unseenCount = unseenCount;
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    }

    //for team
    else if (req.user.role === "Team") {
      const allowedTypes = ["Event", "Announcement"];
      try {
        notifications = await Notification.find({
          createdAt: { $gte: oneWeekAgo },
          type: { $in: allowedTypes },
        })
          .sort({ createdAt: -1 })
          .populate({ path: "createdBy", select: "name profile" });

        const totalCount = notifications.length;
        let seenCount = 0;
        const seenNotification = notifications.map((notification) => {
          const check = notification.seenId.includes(id);
          if (check === true) {
            seenCount++;
          }
          return seenCount;
        });
        const unseenCount = totalCount - seenCount;
        response.data.unseenCount = unseenCount;
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    }
    let result = notifications;
    if (result.length > 0) {
      totalPage = Math.ceil(result.length / limit);
      result = result.slice(startIndex, page * limit);
      response.success = true;
      response.message = "Your Notification";
      response.data.result = result;
      response.data.totalPage = totalPage;
      res.status(200).json(response);

    } else {
      response.errMessage = undefined;
      response.data.result = undefined;
      response.data = undefined;
      response.message = "Notification not found";
      return res.status(400).json(response);
    }
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    console.log(err);
    res.status(400).json(response);
  }
};

module.exports.updateStatus = async (req, res) => {
  let response = {
    success: false,
    message: "",
    errMessage: "",
  };
  try {
    const id = req.user.userId;
    const _id = req.body._id;

    const statusUpdate = await Notification.findOneAndUpdate(
      { _id: _id },
      { $addToSet: { seenId: id } },
      { new: true }
    );

    await statusUpdate.save();

    if (statusUpdate) {
      response.success = true;
      response.message = "Notifications updated created successfully";
      response.statusUpdate = statusUpdate;
      return res.status(201).json(response);
    } else {
      response.message = "Failed to update notification";
      return res.status(400).json(response);
    }
  } catch (err) {
    console.error("Error", err);
    response.errMessage = err.message;
    response.message = "Internal server error";
    return res.status(500).json(response);
  }
};

module.exports.deleteNotification = async (req,res )=>{
  let response = {
    success: false,
    message: "",
    errMessage: "",
  };
  
  const { slug } = req.params;

  try{
    const notification = await Notification.findOneAndDelete({notificationId: slug})
    if (notification) {
    response.success = true;
    response.message = "Notification deleted successfully";
    res.status(200).json(response);
  }}
  catch(err) {
    response.message = "Please try again , failed to delete notification. ";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};
