const User = require("../models/User");
const Events = require("../models/Events");

module.exports.getReport = async (req, res) => {
  let { name, teamName, startDates, endDate, sort } = req.query;
  let page = parseInt(req.query.page) || 1;
  let limit = 8;
  let sortData = {};
  if (!name) name = "";
  if (startDates == "" || startDates == null)
    startDates = new Date("1972-01-01");
  if (endDate == "" || endDate == null) endDate = new Date("2099-01-01");
  startDates = new Date(startDates);
  endDate = new Date(endDate);

  const startIndex = (page - 1) * limit;

  let response = {
    success: false,
    message: "",
    errMessage: "",
    data: {
      result: "",
      totalPage: { unapprovedPage: "", approvedPage: "", rejectedPage: "" },
      totalEvents: "",
      unapproved: "",
      approved: "",
      rejected: "",
    },
  };

  if (sort == 1) {
    sortData = { name: 1 };
  } else if (sort == 2) {
    sortData = { "eventDates.startDate": 1 };
  }

  try {
    let litTeam = await User.findOne({ name: "Literary Team" });
    let council = await User.findOne({ roleModel: "Council" });

    if (!(council || litTeam)) {
      response.success = true;
      response.message = "Unauthorized user";
      return res.status(200).json(response);
    } else {
      const regex = new RegExp(name, 'i'); 

      let result = await Events.find({ name: regex })
        .populate([{ path: "createdBy", select: "name" }])
        .sort(sortData)
        .collation({ locale: "en", caseLevel: true });

      let teamList = await User.find({ roleModel: "Team" })
        .select("name")
        .sort({ name: 1 })
        .collation({ locale: "en", caseLevel: true });

      result = result.filter((item) => {
        return (
          JSON.stringify(item.eventDates.startDate) >=
            JSON.stringify(startDates) &&
          JSON.stringify(item.eventDates.endDate) <= JSON.stringify(endDate)
        );
      });

      if (teamName) {
        result = result.filter((item) => item.createdBy.name == teamName);
      }

      if (result.length >= 0) {
        response.data.totalEvents = result.length;
        let i,
          submitted = 0;
        for (i = 0; i < result.length; i++) {
          if (result[i].report) {
            submitted++;
          }
        }

        let unapprovedReports = result.filter(
          (item) => item.reportStatus === "Unapproved"
        );

        let approvedReports = result.filter(
          (item) => item.reportStatus === "Approved"
        );

        let rejectedReports = result.filter(
          (item) => item.reportStatus === "Rejected"
        );

        totalPage = Math.ceil(result.length / limit);
        unapprovedPage = Math.ceil(unapprovedReports.length / limit);
        approvedPage = Math.ceil(approvedReports.length / limit);
        rejectedPage = Math.ceil(rejectedReports.length / limit);
        result = result.slice(startIndex, page * limit);
        unapprovedReports = unapprovedReports.slice(startIndex, page * limit);
        approvedReports = approvedReports.slice(startIndex, page * limit);
        rejectedReports = rejectedReports.slice(startIndex, page * limit);
        response.success = true;
        response.errMessage = undefined;
        response.message = undefined;
        response.data.result = result;
        response.data.teamList = teamList;
        response.data.totalPage.unapprovedPage = unapprovedPage;
        response.data.totalPage.approvedPage = approvedPage;
        response.data.totalPage.rejectedPage = rejectedPage;
        response.data.submitted = submitted;
        response.data.unapproved = unapprovedReports;
        response.data.approved = approvedReports;
        response.data.rejected = rejectedReports;
        res.status(200).json(response);
      } else {
        response.success = true;
        response.errMessage = undefined;
        response.data.result = undefined;
        response.data = undefined;
        response.message = "No results found";
        return res.status(200).json(response);
      }
    }
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};

module.exports.approveReport = async (req, res) => {
  const eventId = req.params.id;
  let response = { success: false, message: "" };

  Events.findOneAndUpdate(
    { _id: eventId },
    {
      $set: {
        reportStatus: "Approved",
        reportRejection: "",
      },
    },
    { new: true }
  )
    .then((result) => {
      if (!result) {
        response.message = "Something went wrong. Please try again.";
        return res.status(400).json(response);
      }
      response.success = true;
      response.message = "Event report approved successfully";
      res.status(200).json(response);
    })
    .catch((err) => {
      response.errMessage = err.message;
      response.message = "Something went wrong. Please try again.";
      res.status(400).json(response);
    });
};

module.exports.rejectReport = async (req, res) => {
  const eventId = req.params.id;
  const userId = req.user.userId;
  const { reason } = req.body;
  let response = { success: false, message: "" };

  Events.findOneAndUpdate(
    { _id: eventId },
    {
      $set: {
        reportStatus: "Rejected",
        // report: "",
        reportRejection: {
          rejectedBy: userId,
          reason: reason,
        },
      },
    },
    { new: true }
  )
    .then((result) => {
      if (!result) {
        response.message = "Something went wrong. Please try again.";
        return res.status(400).json(response);
      }
      response.success = true;
      response.message = "Event report rejected successfully";
      res.status(200).json(response);
    })
    .catch((err) => {
      response.errMessage = err.message;
      response.message = "Something went wrong. Please try again.";
      res.status(400).json(response);
    });
};
