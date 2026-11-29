const Notes = require("../models/Notes");
const constant = require("../constant");

module.exports.notesUpload = async (req, res) => {
  const { semester, branch, subject, title, link } = req.body;
  const userId = req.user.userId;
  let regex = new RegExp(
    /(ftp|http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-\/]))?/
  );

  let response = { success: false, message: "", errMessage: "" };

  if (!title) {
    response.message = "Please provide a title";
    return res.status(400).json(response);
  } else if (!constant.semester.includes(semester)) {
    response.message = "Please provide a proper semester";
    return res.status(400).json(response);
  } else if (!constant.subject.includes(subject)) {
    response.message = "Please provide a proper subject";
    return res.status(400).json(response);
  } else if (!constant.branch.includes(branch)) {
    response.message = "Please provide a proper branch";
    return res.status(400).json(response);
  } else if (!link.match(regex)) {
    response.message = "Please provide a proper link";
    return res.status(400).json(response);
  }

  let notes = new Notes({
    createdBy: userId,
    semester,
    branch,
    subject,
    title,
    link,
  });

  await notes
    .save()
    .then((result) => {
      if (result) {
        response.success = true;
        response.message = "Notes uploaded successfully";
        response.errMessage = undefined;
        res.status(201).json(response);
      }
    })
    .catch((err) => {
      response.errMessage = err.message;
      response.message = "Something went wrong. Please try again.";
      res.status(400).json(response);
    });
};

module.exports.myNotes = async (req, res) => {
  let id = req.user.userId;
  let page = parseInt(req.query.page) || 1;
  let limit = parseInt(req.query.limit) || 15;
  const startIndex = (page - 1) * limit;
  let response = {
    success: false,
    message: "",
    errMessage: "",
    data: { myUploads: "", totalPage: "" },
  };
  let promises = [];

  promises.push(
    Notes.find({
      createdBy: id,
    })
      .populate([{ path: "createdBy", select: "name" }])
      .limit(limit)
      .skip(startIndex)
      .sort({ createdAt: -1 })
  );

  promises.push(
    Notes.countDocuments({
      createdBy: id,
    })
  );

  Promise.all(promises)
    .then(([myUploads, totalPage]) => {
      if (!(myUploads == "")) {
        totalPage = Math.ceil(totalPage / limit);
        response.success = true;
        response.data.totalPage = totalPage;
        response.data.myUploads = myUploads;
        response.errMessage = undefined;
      } else {
        response.message = "You haven't uploaded anything yet";
      }
      return res.status(200).json(response);
    })

    .catch((err) => {
      response.message = "Something went wrong. Please try again.";
      response.errMessage = err.message;
      response.data = undefined;
      res.status(400).json(response);
    });
};

module.exports.getNotes = async (req, res) => {
  let { semester, branch, subject } = req.query;
  let page = parseInt(req.query.page) || 1;
  let limit = parseInt(req.query.limit) || 15;
  const startIndex = (page - 1) * limit;
  let find = {};
  if (!subject) subject = "";
  if (semester) find.semester = semester;
  if (branch) find.branch = branch;
  let response = {
    success: false,
    errMessage: "",
    message: "",
    data: { searchData: "", totalPage: "" },
  };

  const regex = new RegExp(subject, 'i'); 

  let promises = [];

  promises.push(
    Notes.find({
      $and: [find, { subject: regex }],
    })
      .populate([{ path: "createdBy", select: "name" }])
      .limit(limit)
      .skip(startIndex)
      .sort({ createdAt: -1 })
  );

  promises.push(
    Notes.countDocuments({
      $and: [find, { subject: regex }],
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
      } else {
        response.message = "No results found";
      }
      return res.status(200).json(response);
    })
    .catch((err) => {
      response.message = "Something went wrong. Please try again.";
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};

module.exports.notesDelete = async (req, res) => {
  const { id } = req.params;
  let response = { success: false, message: "", errMessage: "" };

  await Notes.findOneAndDelete({ _id: id, createdBy: req.user.userId })
    .then((result) => {
      if (result) {
        response.success = true;
        response.message = "Notes deleted successfully.";
        response.errMessage = undefined;
        res.status(200).json(response);
      } else {
        response.message = "Not Authorized";
        res.status(401).json(response);
      }
    })
    .catch((err) => {
      response.message = "Something went wrong. Please try again.";
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};
