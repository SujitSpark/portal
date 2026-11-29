const constant = require("../constant");
const User = require("../models/User");
const Railway = require("../models/RailwayConcession");
const nodemailer = require("nodemailer");
const jsonexport = require("jsonexport");
const fs = require("fs");

module.exports.applyConcession = async (req, res) => {
  const userId = req.user.userId;
  let applicant = {
    name: "",
    prn: "",
    branch: "",
    year: "",
    dob: null,
    gender: "",
  };
  let response = { success: false, message: "" },
    dateToday,
    dateLast,
    diff;

  try {
    const { line, from, journeyClass, address, previousConcessionId } =
      req.body;
    if(!previousConcessionId){
      if (!constant.line.includes(line)) {
        response.message = "Please enter the line";
        return res.status(401).send(response);
      } else if (!from) {
        response.message = "Please enter the start Destination ";
        return res.status(401).send(response);
      } else if (!journeyClass) {
        response.message = "Please enter a Class";
        return res.status(401).send(response);
      } else if (!address) {
        response.message = "Please enter the address";
        return res.status(401).send(response);
      }
    }


    // try {
    //   const { line, to, journeyClass, address } = req.body;
    //   if (!constant.line.includes(line)) {
    //     response.message = "Please enter the line";
    //     return res.status(401).send(response);
    //   } else if (!to) {
    //     response.message = "Please enter the start Destination ";
    //     return res.status(401).send(response);
    //   } else if (!journeyClass) {
    //     response.message = "Please enter a Class";
    //     return res.status(401).send(response);
    //   } else if (!address) {
    //     response.message = "Please enter the address";
    //     return res.status(401).send(response);
    //   }

    let user = await User.findOne({ _id: userId }).select("name").populate({
      path: "role",
      model: "Student",
      select: "prn branch year dob gender",
    });

    const userPrn = user.role.prn;

    const lastConcession = await Railway.findOne({
      // status: { $nin: ["Rejected","Delivered"] },
      "applicant.prn": userPrn,
      createdBy: userId,
    }).sort({ updatedAt: -1 });
    if (lastConcession) {
      // console.log(lastConcession, "lastConcession");

      const createdBy = lastConcession.createdBy.toString();

      dateLast = new Date(lastConcession.updatedAt).getTime();
      dateToday = new Date().getTime();
      diff = (dateToday - dateLast) / (1000 * 3600 * 24);
    }

    if (lastConcession && diff < 85 && lastConcession.status !== "Rejected") {
      response.message = "You cannot apply for concession for 85 days";
      return res.status(400).json(response);
    }

    if (!user) {
      response.message = "Failed to apply for concession. Please try again";
      res.status(400).json(response);
    }

    applicant.name = user.name;
    applicant.prn = user.role.prn;
    applicant.year = user.role.year;
    applicant.branch = user.role.branch;
    applicant.dob = user.role.dob;
    applicant.gender = user.role.gender;

    let application = new Railway({
      line,
      createdBy: userId,
      from,
      applicant,
      to:"Nerul",
      journeyClass,
      address,
      period: "Quarterly",
      previousConcessionId,
    });
    const concession = await application.save();
    // let concessionData = {
    //   createdBy: userId,
    //   applicant,
    //   to: "Nerul",
    //   period: "Quarterly",
    //   previousConcessionId
    // }

    // if(previousConcessionId){
    //   const oldConcession = await Railway.findById(previousConcessionId);
    //   if (!oldConcession){
    //     return res.status(400).json({
    //       success:false,
    //       message: "Invalid Previous Concession ID"
    //     })
    //   };
    //   concessionData.line = oldConcession.line;
    //   concessionData.from = oldConcession.from;
    //   concessionData.journeyClass = oldConcession.journeyClass;
    //   concessionData.address = oldConcession.address;
    // } else {
    //   concessionData.line = line;
    //   concessionData.from = from;
    //   concessionData.journeyClass = journeyClass;
    //   concessionData.address = address;
    // }
    // let application = new Railway(concessionData);
    // const concession = await application.save();
    if (concession) {
      response.success = true;
      response.message = "Applied successfully";
      res.status(200).json(response);
    } else {
      response.message = "Failed to apply for concession. Please try again";
      res.status(400).json(response);
    }
  } catch (err) {
    response.errMessage = err.message;
    response.message = "Failed to apply for concession. Please try again";
    res.status(400).json(response);
  }
};

module.exports.getMyApplication = async (req, res) => {
  let response = {
    success: false,
    data: { applications: "", totalPage: "" },
  };
  const userId = req.user.userId;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 4;
  const startIndex = (page - 1) * limit;

  let promises = [];

  //application
  promises.push(
    Railway.find({
      createdBy: userId,
    })
      .sort({ createdAt: -1 })
      .select(
        "line from to journeyClass address status createdAt period previousConcessionId",
      )
      .limit(limit)
      .skip(startIndex),
  );

  //total page
  promises.push(
    Railway.countDocuments({
      createdBy: userId,
    }),
  );

  Promise.all(promises)
    .then(([applications, totalPage]) => {
      if (applications && totalPage) {
        response.success = true;
        response.data.applications = applications;
        response.data.totalPage = Math.ceil(totalPage / limit);
        return res.status(200).json(response);
      } else {
        response.message = "No concession Found";
        return res.status(200).json(response);
      }
    })
    .catch((err) => {
      response.errMessage = err.message;
      return res.status(400).json(response);
    });
};

module.exports.getAllApplication = async (req, res) => {
  let response = {
    success: false,
    data: {
      searchData: "",
      totalPage: "",
    },
  };
  let { searchField, status } = req.query;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 9;
  const startIndex = (page - 1) * limit;
  const regex = new RegExp(searchField, "i");
  let find = {},
    promises = [];
  if (!searchField) searchField = "";
  if (status) find.status = status;

  promises.push(
    Railway.find({
      $and: [find, { "applicant.name": regex }],
    })
      .select(
        "applicant from to journeyClass address createdAt period formNumber previousConcessionId",
      )
      .limit(limit)
      .skip(startIndex)
      .sort({ createdAt: -1 }),
  );

  promises.push(
    Railway.countDocuments({
      $and: [find, { "applicant.name": regex }],
    }),
  );

  Promise.all(promises)
    .then(([searchData, totalPage]) => {
      if (!(searchData == "")) {
        totalPage = Math.ceil(totalPage / limit);
        response.success = true;
        response.message = "data found";
        response.data.totalPage = totalPage;
        response.data.searchData = searchData;
        return res.status(200).json(response);
      } else {
        response.message = "No result found";
        return res.status(200).json(response);
      }
    })
    .catch((err) => {
      response.message = "Something went wrong. Please try again.";
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};

module.exports.getApplication = async (req, res) => {
  let { searchField } = req.query;
  let page = parseInt(req.query.page) || 1;
  let limit = parseInt(req.query.limit) || 9;
  if (!searchField) searchField = "";
  const startIndex = (page - 1) * limit;
  let response = {
    success: false,
    data: { searchData: "", totalPage: "" },
    message: "",
    errMessage: "",
  };

  let promises = [];
  const regex = new RegExp(searchField, "i");

  promises.push(
    Railway.find({
      name: regex,
    })
      .limit(limit)
      .skip(startIndex)
      .sort({ createdAt: -1 }),
  );

  promises.push(
    Railway.countDocuments({
      name: regex,
    }),
  );

  Promise.all(promises)
    .then(([searchData, totalPage]) => {
      if (!(searchData == "")) {
        response.success = true;
        response.data.totalPage = Math.ceil(totalPage / limit);
        response.data.searchData = searchData;
      } else {
        response.message = "Railway Concession not found";
      }
      return res.status(200).json(response);
    })
    .catch((err) => {
      response.message = undefined;
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};

module.exports.acceptConcession = async (req, res) => {
  const { id } = req.params;
  let response = { success: false, message: "" };

  try {
    let result = await Railway.findOneAndUpdate(
      { _id: id },
      { $set: { status: "Accepted" }, new: true },
    );
    if (result) {
      let user = await User.findOne({ _id: result.createdBy });
      let transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.TEAM_EMAIL,
          pass: process.env.TEAM_PASSWORD,
        },
      });

      let mailOptions = {
        from: process.env.TEAM_EMAIL,
        to: user.email,
        subject: "Sending Email using Node.js",
        text: "That was easy!",
      };

      transporter.sendMail(mailOptions, function (error, info) {
        if (error) {
          return null;
        } else {
          console.log("Email sent: " + info.response);
        }
      });
      response.success = true;
      response.message = "Concession accepted successfully.";
      res.status(200).json(response);
    } else {
      response.message = "Not Authorized";
      res.status(401).json(response);
    }
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};

module.exports.rejectConcession = async (req, res) => {
  const { id } = req.params;
  let response = { success: false, message: "" };

  try {
    let result = await Railway.findOneAndUpdate(
      { _id: id },
      { $set: { status: "Rejected" } },
    );
    if (result) {
      let user = await User.findOne({ _id: result.createdBy });
      let transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.TEAM_EMAIL,
          pass: process.env.TEAM_PASSWORD,
        },
      });

      let mailOptions = {
        from: process.env.TEAM_EMAIL,
        to: user.email,
        subject: "Sending Email using Node.js",
        text: "That was easy!",
      };

      transporter.sendMail(mailOptions, function (error, info) {
        if (error) {
          return null;
        } else {
          console.log("Email sent: " + info.response);
        }
      });
      response.success = true;
      response.message = "Concession rejected successfully.";
      res.status(200).json(response);
    } else {
      response.message = "Not Authorized";
      res.status(401).json(response);
    }
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};

module.exports.deliveredConcession = async (req, res) => {
  const { id } = req.params;
  let response = { success: false, message: "", data: "" };

  try {
    const { formNo } = req.body;

    if (!formNo) {
      response.message = "Please provide a form number to the application";
      return res.status(400).json(response);
    }

    let result = await Railway.findOneAndUpdate(
      { _id: id },
      { $set: { status: "Delivered", formNumber: formNo } },
      { new: true },
    );
    if (result) {
      response.data = result;
      response.success = true;
      response.message = "Concession delivered successfully.";
      res.status(200).json(response);
    } else {
      response.message = "Not Authorized";
      res.status(401).json(response);
    }
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};

module.exports.getDeliveredConcession = async (req, res) => {
  const { id } = req.params;
  let response = { success: false, message: "" };

  try {
    let result = await Railway.findOne({ _id: id }).lean();
    if (result) {
      if (!result.hasOwnProperty("previousConcessionId") || result.previousConcessionId === null) {
        result.previousConcessionId = "-"; 
      }
      response.data = result;
      response.success = true;
      response.message = "Concession found successfully.";
      res.status(200).json(response);
    } else {
      response.message = "Not Authorized";
      res.status(401).json(response);
    }
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};

module.exports.downloadData = async (req, res) => {
  let response = { success: false, message: "" };
  let { startDate, endDate } = req.query;

  startDate = startDate ? new Date(startDate) : new Date("1972-01-01");
  endDate = endDate ? new Date(endDate) : new Date("2099-01-01");

  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
    return res.status(400).json({
      success: false,
      message: "Invalid date format",
    });
  }

  try {
    let result = await Railway.find({
      status: "Delivered",
      updatedAt: {
        $gte: startDate,
        $lte: endDate,
      },
    })
      .sort({ updatedAt: 1 })
      .select(
        "applicant line from to journeyClass address period formNumber updatedAt -_id"
      )
      .lean(); // important

    const formatted = result.map((item) => ({
      formNumber: item.formNumber,
      updatedAt: item.updatedAt,
      name: item.applicant && item.applicant.name,
      dob: item.applicant && item.applicant.dob,
      gender: item.applicant && item.applicant.gender,
      from: item.from,
      to: item.to,
      period: item.period,
      journeyClass: item.journeyClass,
      address: item.address,
    }));

    if (formatted.length) {
      const output = `Railway_${Date.now()}.csv`;

      jsonexport(
        formatted,
        {
          headers: [
            "formNumber",
            "updatedAt",
            "name",
            "dob",
            "gender",
            "from",
            "to",
            "period",
            "journeyClass",
            "address",
          ],
          rename: [
            "Form No.",
            "Issued Date",
            "Name",
            "DOB",
            "Gender",
            "From",
            "To",
            "Period",
            "Class",
            "Address",
          ],
        },
        function (err, csv) {
          if (err) return res.status(500).json({ message: err.message });

          fs.writeFileSync(output, csv);

          res.download(output, function (err) {
            if (!err) fs.unlinkSync(output);
          });
        }
      );
    } else {
      return res.json({ success: false, message: "No records found" });
    }
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    return res.status(400).json(response);
  }
};

module.exports.updateConcession = async (req, res) => {
  const userId = req.user.userId;
  let response = { success: false, message: "" };
  const { line, from, journeyClass, address, previousConcessionId } = req.body;
  if (!constant.line.includes(line)) {
    response.message = "Please enter the line";
    return res.status(401).send(response);
  } else if (!from) {
    response.message = "Please enter the start Destination ";
    return res.status(401).send(response);
  } else if (!journeyClass) {
    response.message = "Please enter a Class";
    return res.status(401).send(response);
  } else if (!address) {
    response.message = "Please enter the address";
    return res.status(401).send(response);
  }

  const updatedConcession = {
    line,
    from,
    journeyClass,
    address,
    previousConcessionId,
  };

  // const { line, to, journeyClass, address } = req.body;

  // if (!constant.line.includes(line)) {
  //   response.message = "Please enter the line";
  //   return res.status(401).send(response);
  // } else if (!to) {
  //   response.message = "Please enter the start Destination ";
  //   return res.status(401).send(response);
  // } else if (!journeyClass) {
  //   response.message = "Please enter a Class";
  //   return res.status(401).send(response);
  // } else if (!address) {
  //   response.message = "Please enter the address";
  //   return res.status(401).send(response);
  // }

  // const updatedConcession = {
  //   line,
  //   to,
  //   journeyClass,
  //   address,
  // };

  await Railway.findOneAndUpdate(
    {
      createdBy: userId,
      status: "Pending",
    },
    { $set: updatedConcession },
    { new: true },
  )
    .then((result) => {
      if (result) {
        response.success = true;
        response.message = "Application updated successfully";
        res.status(200).json(response);
      } else {
        response.message = "Failed to update concession. Please try again";
        res.status(400).json(response);
      }
    })
    .catch((err) => {
      response.errMessage = err.message;
      response.message = "Failed to update concession. Please try again";
      res.status(400).json(response);
    });
};

module.exports.deleteConcession = async (req, res) => {
  const userId = req.user.userId;
  let response = { success: false, message: "", errMessage: "" };
  await Railway.findOneAndDelete({
    createdBy: userId,
    status: "Pending",
  })
    .then((result) => {
      if (result) {
        response.success = true;
        response.message = "Application deleted successfully";
        res.status(200).json(response);
      } else {
        response.message = "Failed to delete application. Please try again";
        res.status(400).json(response);
      }
    })
    .catch((err) => {
      response.message = "Failed to delete application. Please try again";
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};

module.exports.getPendingApplication = async (req, res) => {
  const userId = req.user.userId;
  let response = { success: false, data: {}, message: "", errMessage: "" };
  await Railway.findOne({ createdBy: userId, status: "Pending" })
    .then((result) => {
      if (result) {
        response.success = true;
        response.data = result;
        return res.status(200).json(response);
      } else {
        response.message = "Application not found";
        res.status(400).json(response);
      }
    })
    .catch((err) => {
      response.message = "Something went wrong. Please try again.";
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};
