const Announcement = require("../models/Announcements.js");
const Notification = require("../models/Notification.js")
const constant = require("../constant");
let path = require("path");
const fs = require("fs");
const slugify = require("slugify");
const { nanoid } = require("nanoid");
const createDOMPurify = require("dompurify");
const { JSDOM } = require("jsdom");
const DOMPurify = createDOMPurify(new JSDOM("").window);

module.exports.createAnnouncement = async (req, res, next) => {
  const userId = req.user.userId;
  let randomString = nanoid(5);
  let response = { success: false, message: "", errMessage: "" };
  const { title, body, branch, year, link, isInternship } = req.body;

  const validate = (url) => {
    let pattern =
      /(ftp|http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-\/]))?/;
    return pattern.test(url);
  };

  const checkValidation = (value, constants, name) => {
    let valueArray;
    let validation = true;
    if (value) {
      valueArray = JSON.parse(value);
      if (valueArray.length == 0) {
        validation = false;
      }
      for (let index = 0; index < valueArray.length; index++) {
        let element = valueArray[index];
        if (!constants.includes(element)) {
          validation = false;
          break;
        }
      }
      if (valueArray.includes("ALL")) {
        valueArray = "ALL";
      }
      if (
        name == "year" &&
        valueArray.includes("FE") &&
        valueArray.includes("SE") &&
        valueArray.includes("TE") &&
        valueArray.includes("BE")
      ) {
        valueArray = "ALL";
      }
      if (
        name == "branch" &&
        valueArray.includes("CE") &&
        valueArray.includes("IT") &&
        valueArray.includes("ECS") &&
        valueArray.includes("PPT") &&
        valueArray.includes("EXTC") &&
        valueArray.includes("ME") &&
        valueArray.includes("AIDS") &&
        valueArray.includes("AIML") &&
        valueArray.includes("CSE")
      ) {
        valueArray = "ALL";
      }
    } else {
      validation = false;
    }
    return { validation, valueArray };
  };

  const branchObj = checkValidation(branch, constant.branch, "branch");
  const yearObj = checkValidation(year, constant.year, "year");

  if (!title) {
    response.message = "Please provide a title to the Announcement";
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.send(response);
  } else if (!body) {
    response.message = "Please write a few lines in the announcement";
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.send(response);
  } else if (!branchObj.validation) {
    response.message = "Please enter a valid branch";
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.send(response);
  } else if (!yearObj.validation) {
    response.message = "Please enter a valid year";
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.send(response);
  } else if (link && !validate(link)) {
    response.message = "Please enter a valid link";
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.send(response);
  }

  let image;
  if (req.file && req.file.originalname != "") {
    if (process.env.NODE_ENV == "prod")
      image = process.env.APP_URL + "/images/announcement/" + req.file.filename;
    if (process.env.NODE_ENV == "test")
      image =
        process.env.APP_TEST_URL + "/images/announcement/" + req.file.filename;
    if (process.env.NODE_ENV == "dev")
      image =
        process.env.APP_DEV_URL + "/images/announcement/" + req.file.filename;
  }

  let announcement = new Announcement({
    createdBy: userId,
    title,
    body: DOMPurify.sanitize(body),
    image,
    branch: branchObj.valueArray,
    year: yearObj.valueArray,
    link,
    slug: randomString + "-" + slugify(title, { lower: true }),
    isInternship,
  });

  await announcement
    .save()
    .then((result) => {
      if (result) {
        response.success = true;
        response.message = "Announcement created successfully";
        return res.status(201).json(response);
        // return next();
      }
    })
    .catch((err) => {
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      response.errMessage = err.message;
      response.message = "Failed to create announcement. Please try again";
      res.status(400).json(response);
    });
};

module.exports.updateAnnouncement = async (req, res, next) => {
  const { slug } = req.params;
  const userId = req.user.userId;
  let randomString = nanoid(5),
    newSlug;
  let response = { success: false, message: "", errMessage: "" };

  const { title, body, link, branch, year, oldImage } = req.body;

  const validate = (url) => {
    let pattern =
      /(ftp|http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-\/]))?/;
    return pattern.test(url);
  };

  const checkValidation = (value, constants, name) => {
    let valueArray;
    let validation = true;
    if (value) {
      valueArray = JSON.parse(value);
      if (valueArray.length == 0) {
        validation = false;
      }
      for (let index = 0; index < valueArray.length; index++) {
        const element = valueArray[index];
        if (!constants.includes(element)) {
          validation = false;
          break;
        }
      }
      if (valueArray.includes("ALL")) {
        valueArray = "ALL";
      }
      if (
        name == "year" &&
        valueArray.includes("FE") &&
        valueArray.includes("SE") &&
        valueArray.includes("TE") &&
        valueArray.includes("BE")
      ) {
        valueArray = "ALL";
      }
      if (
        name == "branch" &&
        valueArray.includes("CE") &&
        valueArray.includes("IT") &&
        valueArray.includes("ECS") &&
        valueArray.includes("PPT") &&
        valueArray.includes("EXTC") &&
        valueArray.includes("ME") &&
        valueArray.includes("AIDS") &&
        valueArray.includes("AIML") &&
        valueArray.includes("CSE")
      ) {
        valueArray = "ALL";
      }
    } else {
      validation = false;
    }
    return { validation, valueArray };
  };
  const branchObj = checkValidation(branch, constant.branch, "branch");
  const yearObj = checkValidation(year, constant.year, "year");

  if (!title) {
    response.message = "Please provide a title to the Announcement";
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.send(response);
  } else if (!body) {
    response.message = "Please write a few lines in the announcement";
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.send(response);
  } else if (!branchObj.validation) {
    response.message = "Please enter a valid branch";
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.send(response);
  } else if (!yearObj.validation) {
    response.message = "Please enter a valid year";
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.send(response);
  } else if (link && !validate(link)) {
    response.message = "Please enter a valid link";
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.send(response);
  }
  let image;
  if (req.file) {
    if (process.env.NODE_ENV == "prod")
      image = process.env.APP_URL + "/images/announcement/" + req.file.filename;
    if (process.env.NODE_ENV == "test")
      image =
        process.env.APP_TEST_URL + "/images/announcement/" + req.file.filename;
    if (process.env.NODE_ENV == "dev")
      image =
        process.env.APP_DEV_URL + "/images/announcement/" + req.file.filename;
  } else if (oldImage) {
    image = "";
  }

  await Announcement.findOne({ slug })
    .then((data) => {
      if (data.title != title) {
        newSlug = randomString + "-" + slugify(title, { lower: true });
      } else {
        newSlug = slug;
      }
    })
    .catch((err) => {
      response.errMessage = err.message;
      response.message = "Failed to update announcement , please try again";
      return res.status(400).json(response);
    });

  const updatedAnnouncement = {
    title,
    body: DOMPurify.sanitize(body),
    image,
    branch: branchObj.valueArray,
    year: yearObj.valueArray,
    link,
    slug: newSlug,
  };
  await Announcement.findOneAndUpdate(
    { slug: slug, createdBy: userId },
    { $set: updatedAnnouncement },
    { new: true }
  )
    .then((result) => {
      if (oldImage && image !== oldImage) {
        let imageName = oldImage.split("/");
        let imagePath =
          path.join(__dirname, "../public/images/announcement/") +
          imageName[imageName.length - 1];
          if(fs.existsSync(imagePath)){
        fs.unlink(imagePath, (err) => {
          if (err) {
            // console.error(err);
            return;
          } else {
            // console.log("deleted");
          }
        });
      }
      }
      if (result) {
        response.success = true;
        response.message = "Announcement updated successfully";
        return res.status(201).json(response);
        // return next();
      }
    })
    .catch((err) => {
      fs.unlinkSync(req.file.path);
      response.errMessage = err.message;
      response.message = "Update failed. Please try again.";
      res.status(400).json(response);
    });
};

module.exports.getAllAnnouncement = async (req, res) => {
  let { branch, year, searchField, isInternship } = req.query;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 8;

  const startIndex = (page - 1) * limit;
  let find = {};
  if (!searchField) searchField = "";
  if (branch != "ALL" && branch) find.branch = branch;
  if (year != "ALL" && year) find.year = year;
  if (isInternship != "") find.isInternship = isInternship;
  

  let promises = [];
  const regex = new RegExp(searchField, 'i'); 

  let response = {
    success: false,
    data: { searchData: "", totalPages: "" },
    message: "",
    errMessage: "",
  };

  promises.push(
    Announcement.find({
      $and: [
        find,
        {
          $or: [{ title: regex }],
        },
      ],
    })
      .populate({ path: "createdBy", select: "name profile role roleModel" })
      .populate({
        path: "createdBy",
        populate: {
          path: "role",
          select: "slug",
        },
      })
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(startIndex)
  );
  promises.push(
    Announcement.countDocuments({
      $and: [
        find,
        {
          $or: [{ title: regex }],
        },
      ],
    })
  );

  Promise.all(promises)
    .then(([searchData, totalPages]) => {
      if (searchData && totalPages) {
        response.success = true;
        response.data.searchData = searchData;
        response.data.totalPages = Math.ceil(totalPages / limit);
        return res.status(200).json(response);
      } else {
        response.success = true;
        response.message = "No result found";
        return res.status(400).json(response);
      }
    })
    .catch((err) => {
      response.message = "Unable to find announcements. Please try again";
      response.errMessage = err.message;
      return res.status(400).json(response);
    });
};

module.exports.deleteAnnouncement = async (req, res) => {
  const { slug } = req.params;
  const userId = req.user.userId;
  let response = { success: false, message: "", errMessage: "" };
  await Announcement.findOneAndDelete({ slug: slug, createdBy: userId })
    .then((result) => {
      if (result.image) {
        let imageName = result.image.split("/");
        let imagePath =
          path.join(__dirname, "../public/images/announcement/") +
          imageName[imageName.length - 1];
          if(fs.existsSync(imagePath)){
        fs.unlink(imagePath, (err) => {
          if (err) {
            // console.error(err);
            return;
          } else {
            // console.log("deleted");
          }
        });
      }
      }
      if (result) {
        response.success = true;
        response.message = "Announcement deleted successfully";
        res.status(200).json(response);
      }
    })
    .catch((err) => {
      response.message = "Failed to delete announcement. Please try again";
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};

module.exports.getMyAnnouncement = async (req, res) => {
  const userId = req.user.userId;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 8;

  const startIndex = (page - 1) * limit;

  let promises = [];

  promises.push(
    Announcement.find({ createdBy: userId })
      .populate({ path: "createdBy", select: "name profile roleModel" })
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(startIndex)
  );

  promises.push(Announcement.countDocuments({ createdBy: userId }));

  Promise.all(promises)
    .then(([data, totalPages]) => {
      let response = { success: false, data: "", totalPages: "" };

      if (data && totalPages) {
        response.success = true;
        response.data = data;
        response.totalPages = Math.ceil(totalPages / limit);
        return res.status(200).json(response);
      } else {
        let response = { success: false, message: "" };
        response.success = true;
        response.message = "No announcements for such category";
        return res.status(400).json(response);
      }
    })
    .catch((err) => {
      let response = { success: false, message: "", errMessage: "" };
      response.message = "Unable to find announcements. Please try again";
      response.errMessage = err.message;
      return res.status(400).json(response);
    });
};

module.exports.singleAnnouncement = async (req, res) => {
  let response = { success: false, data: {}, message: "", errMessage: "" };
  const { slug } = req.params;
  await Announcement.findOne({ slug: slug })
    .then((result) => {
      if (result) {
        response.success = true;
        response.data = result;
        return res.status(200).json(response);
      }
    })
    .catch((err) => {
      response.message = "Announcement not found";
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};
