const mongoose = require("mongoose");
const Alumni = require("../models/Alumni");
const User = require("../models/User");
const Queries = require("../models/Query");
const { nanoid } = require("nanoid");
let path = require("path");
const slugify = require("slugify");
const createDOMPurify = require("dompurify");
const { JSDOM } = require("jsdom");
const fs = require("fs");
const DOMPurify = createDOMPurify(new JSDOM("").window);
const constant = require("../constant");

module.exports.alumniReg = async (req, res) => {
  const _id = mongoose.Types.ObjectId();
  let randomString = nanoid(5);
  let response = {
    success: false,
    message: "",
    errMessage: "",
  };
  // Destructure Data
  const {
    name,
    email,
    branch,
    domains,
    linkedin,
    github,
    employmentType,
    companyName,
    designation,
    qualification,
    passOutYear,
    prn,
    college,
    course,
    postGradYear,
  } = req.body;

  let githubRegex = new RegExp(
    /(https?:\/\/)?(www\.)?github\.com\/[A-Za-z0-9_.-]{1,30}\/?/g
  );

  let linkedinregex = new RegExp(
    /http(s)?:\/\/([\w]+\.)?linkedin\.com\/in\/[A-z0-9_-]+\/?/
  );
  if (!name) {
    response.message = "Please enter your name";
    return res.send(response);
  } else if (prn && !(prn.length == 7 || prn.length == 8 || prn.length == 9)) {
    response.message = "Please provide proper PRN";
    return res.send(response);
  } else if (!constant.branch.includes(branch)) {
    response.message = "Please enter a valid branch";
    return res.send(response);
  } else if (linkedin && !linkedin.match(linkedinregex)) {
    response.message = "Please enter a valid linkedin link";
    return res.send(response);
  } else if (github && !github.match(githubRegex)) {
    response.message = "Please enter a valid github link";
    return res.send(response);
  } else if (passOutYear.length !== 4) {
    response.message = "Please enter a valid year";
    return res.send(response);
  }
  // else if (companyName == "") {
  //   response.message = "Please enter a company name";
  //   return res.send(response);
  // } else if (designation == "") {
  //   response.message = "Please enter a designation";
  //   return res.send(response);
  // } 
  else if (qualification == "") {
    response.message = "Please enter your qualification";
    return res.send(response);
  } else if (college && college == "") {
    response.message = "Please enter your college name";
    return res.send(response);
  } else if (course && course == "") {
    response.message = "Please enter your course";
    return res.send(response);
  } else if (postGradYear && postGradYear.length !== 4) {
    response.message = "Please enter your Post graduation passOut year";
    return res.send(response);
  } else if (
    employmentType &&
    !constant.employmentType.includes(employmentType)
  ) {
    response.message = "Please enter your employment type";
    return res.send(response);
  }

  try {
    const checkUser = await User.findOne({ email });

    if (checkUser) {
      response.message = "Email has already been registered";
      return res.status(400).json(response);
    }
    // let alumni;
    // if(employmentType != ""){
    //     alumni = new Alumni({
    //     createdBy: _id,
    //     name,
    //     branch,
    //     domains,
    //     socialProfile: {
    //       github,
    //       linkedin,
    //     },
    //     employmentType,
    //     companyName,
    //     designation,
    //     qualification,
    //     passOutYear,
    //     slug: randomString + "-" + slugify(name, { lower: true }),
    //     prn,
    //   });
    // }
    // else{
    //   alumni = new Alumni({
    //     createdBy: _id,
    //     name,
    //     branch,
    //     domains,
    //     socialProfile: {
    //       github,
    //       linkedin,
    //     },
    //     companyName,
    //     designation,
    //     qualification,
    //     passOutYear,
    //     slug: randomString + "-" + slugify(name, { lower: true }),
    //     prn,
    //   });
    // }

    let alumni = new Alumni({
      createdBy: _id,
      name,
      branch,
      domains,
      socialProfile: {
        github,
        linkedin,
      },
      employmentType,
      companyName,
      designation,
      qualification,
      passOutYear,
      slug: randomString + "-" + slugify(name, { lower: true }),
      prn,
      college,
      course,
      postGradYear,
    });
    const role = await alumni.save();
    let user = new User({
      _id,
      name,
      email,
      role: role._id,
      roleModel: "Alumni",
    });
    const data = await user.save();
    if (data && role) {
      response.success = true;
      response.message = "Registered Successfully";
      res.status(201).json(response);
    } else {
      response.message = "Registration failed, please try again";
      res.status(400).json(response);
    }
  } catch (error) {

    response.errMessage = error.message;
    response.message = "Registration failed, please try again.";
    res.status(400).json(response);
  }
};

module.exports.updateAlumni = async (req, res) => {
  const userId = req.user.userId;
  let randomString = nanoid(5);
  let response = { success: false, message: "", errMessage: "" };
  try {
    let user = await User.findOne({ _id: userId });
    if (user.roleModel == "Alumni") {
      const {
        name,
        branch,
        domains,
        body,
        github,
        linkedin,
        employmentType,
        companyName,
        designation,
        qualification,
        passOutYear,
        oldProfile,
        prn,
        college,
        postGradYear,
        course,
      } = req.body;

      let domain;
      if (domains) {
        domain = JSON.parse(domains);
      }

      let githubRegex = new RegExp(
        /(https?:\/\/)?(www\.)?github\.com\/[A-Za-z0-9_.-]{1,30}\/?/g
      );

      let linkedinregex = new RegExp(
        /http(s)?:\/\/([\w]+\.)?linkedin\.com\/in\/[A-z0-9_-]+\/?/
      );

      if (!(prn.length == 8 || prn.length == 9)) {
        response.message = "Please provide proper PRN";
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.send(response);
      } else if (!constant.branch.includes(branch)) {
        response.message = "Please enter a valid branch";
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.send(response);
      } else if (github && !github.match(githubRegex)) {
        response.message = "Please enter a valid github link";
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.send(response);
      } else if (linkedin && !linkedin.match(linkedinregex)) {
        response.message = "Please enter a valid linked in link";
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.send(response);
      } else if (!passOutYear && passOutYear.length !== 4) {
        response.message = "Please enter a valid passOut year";
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.send(response);
      } else if (postGradYear && postGradYear.length !== 4) {
        response.message = "Please enter a valid Post graduation passout year";
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.send(response);
      }
      else if (
        employmentType &&
        !constant.employmentType.includes(employmentType)
      ) {
        response.message = "Please enter your employment type";
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.send(response);
      }

      let profile;
      if (req.file) {
        if (process.env.NODE_ENV == "prod")
          profile = process.env.APP_URL + "/images/alumni/" + req.file.filename;
        if (process.env.NODE_ENV == "test")
          profile =
            process.env.APP_TEST_URL + "/images/alumni/" + req.file.filename;
        if (process.env.NODE_ENV == "dev")
          profile =
            process.env.APP_DEV_URL + "/images/alumni/" + req.file.filename;
      } else if (oldProfile) {
        profile = oldProfile;
      }

      const result = await Alumni.findOne({ createdBy: userId }).select("slug");

      await User.findOne({ _id: userId })
        .then((data) => {
          if (data.name != name) {
            newSlug = randomString + "-" + slugify(name, { lower: true });
          } else {
            newSlug = result.slug;
          }
        })
        .catch((err) => {
          response.errMessage = err.message;
          response.message = "Failed to update profile , please try again";
          return res.status(400).json(response);
        });

      const updatedUser = {
        name,
        profile,
      };

      const updatedAlumni = {
        branch,
        body: DOMPurify.sanitize(body),
        socialProfile: {
          github,
          linkedin,
        },
        domains: domain,
        employmentType,
        companyName,
        designation,
        qualification,
        passOutYear,
        prn,
        slug: newSlug,
        college,
        postGradYear,
        course,
      };

      await User.findOneAndUpdate(
        { _id: userId },
        { $set: updatedUser },
        { new: true }
      );

      const alumni = await Alumni.findOneAndUpdate(
        { createdBy: userId },
        { $set: updatedAlumni },
        { new: true }
      );

      if (oldProfile && profile != oldProfile) {
        let imageName = oldProfile.split("/");
        let imagePath =
          path.join(__dirname, "../public/images/alumni/") +
          imageName[imageName.length - 1];
        fs.unlink(imagePath, (err) => {
          if (err) {
            console.error(err);
            return;
          } else {
          }
        });
      }
      response.slug = alumni.slug;
      response.success = true;
      response.message = "Alumni updated successfully";
      res.status(201).json(response);
    } else {
      response.message = "Not an Alumni";
      res.status(400).json(response);
    }
  } catch (err) {
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    response.errMessage = err.message;
    response.message = "Failed to update. Please try again";
    res.status(400).json(response);
  }
};

module.exports.getProfile = async (req, res) => {
  const { slug } = req.params;
  let response = { success: false, message: "", errMessage: "", data: "" };
  await Alumni.findOne({ slug: slug })
    .select(
      "branch passOutYear domains body socialProfile employmentType companyName designation qualification prn slug college course postGradYear"
    )
    .populate({
      path: "createdBy",
      model: "User",
      select: "name email profile",
    })
    .then((result) => {
      if (result) {
        console.log(result);
        response.success = true;
        response.data = result;
        res.status(200).json(response);
      } else {
        response.message = "Alumni Profile not found. Please try again";
        res.status(400).json(response);
      }
    })
    .catch((err) => {
      response.message = "Something went wrong!";
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};

module.exports.getAllAlumni = async (req, res) => {
  let response = {
    success: false,
    data: { result: "", totalPage: "", totalAlumni: "" },
    message: "",
    errMessage: "",
  };
  try {
    let { branch, passOutYear } = req.query;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const startIndex = (page - 1) * limit;
    let totalAlumni = await Alumni.countDocuments();
    let query = {};

    if (passOutYear && !branch) {
      query = { passOutYear: passOutYear };
    } else if (branch && !passOutYear) {
      query = { branch: branch };
    } else if (passOutYear && branch) {
      query = { passOutYear: passOutYear, branch: branch };
    }

    let alumniQuery = Alumni.find(query).populate({ path: "createdBy", select: "name email" });
    let result = await alumniQuery;

    if (result) {
      const totalPage = Math.ceil(result.length / limit);
      result = result.slice(startIndex, page * limit);
      response.success = true;
      response.message = "Alumni found";
      response.data.result = result;
      response.data.totalPage = totalPage;
      response.data.totalAlumni = totalAlumni;
      res.status(200).json(response);
    }
    else if (!result) {
      response.message = "Alumni not found";
      response.data.result = null;
      res.status(404).json(response);
    }
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};


module.exports.createQuery = async (req, res) => {
  // Destructure Data
  const _id = req.user.userId;
  let randomString = nanoid(5);

  let response = { success: false, message: "", errMessage: "" };
  const { query, body, openQueryStatus, domain } = req.body;

  const unlink = () => {
    if (req.files.Queryimages) {
      for (i = 0; i < req.files.Queryimages.length; i++) {
        fs.unlinkSync(req.files.Queryimages[i].path);
      }
    }
  };
  // Validate Data
  try {
    let domains;
    if (domain) {
      domains = JSON.parse(domain);
    }
    if (!query) {
      response.message = "Please write a few lines in the query";
      unlink();
      return res.status(400).json(response);
    } else if (domains.length < 2) {
      toast.warn("Please provide atleast 1 domain tags");
      return false;
    } else if (!body || body.split(" ").length < 25) {
      response.message = "Please give a proper description";
      unlink();
      return res.status(400).json(response);
    }

    let QueryGallery = new Array();
    if (req.files.Queryimages) {
      let temp = "";
      for (i = 0; i < req.files.Queryimages.length; i++) {
        if (req.files.Queryimages[i].filename) {
          if (process.env.NODE_ENV == "prod")
            temp =
              process.env.APP_URL +
              "/images/query/" +
              req.files.Queryimages[i].filename;
          if (process.env.NODE_ENV == "test")
            temp =
              process.env.APP_TEST_URL +
              "/images/query/" +
              req.files.Queryimages[i].filename;
          if (process.env.NODE_ENV == "dev")
            temp =
              process.env.APP_DEV_URL +
              "/images/query/" +
              req.files.Queryimages[i].filename;
          QueryGallery.push(temp);
        }
      }
    }
    //   Make Object To be saved in DB
    let Query = new Queries({
      createdBy: _id,
      query: DOMPurify.sanitize(query),
      slug: randomString + "-" + slugify(query, { lower: true }),
      body: DOMPurify.sanitize(body),
      images: QueryGallery,
      domain: domains,
      openQueryStatus,
    });

    //   Saving Data
    await Query.save()
      .then((result) => {
        if (result) {
          response.success = true;
          response.message = "Query Created Successfully";
          return res.status(201).json(response);
        }
      })
      .catch((err) => {
        console.log(err);
        unlink();
        response.errMessage = err.message;
        response.message = `Error in creating query`;
        return res.status(400).json(response);
      });
  } catch (err) {
    console.log(err);
    response.errMessage = err.message;
    response.message = "Posting Query Failed";
    res.status(400).json(response);
  }
};

module.exports.updateQuery = async (req, res) => {
  // Destructure Data
  const { slug } = req.params;
  const _id = req.user.userId;
  let randomString = nanoid(5);
  let newSlug;

  let response = { success: false, message: "", errMessage: "" };
  let { query, body, openQueryStatus, domain, oldGallery } = req.body;
  console.log(req.body);
  oldGallery = JSON.parse(oldGallery);
  const unlink = () => {
    if (req.files.Queryimages) {
      for (i = 0; i < req.files.Queryimages.length; i++) {
        fs.unlinkSync(req.files.Queryimages[i].path);
      }
    }
  };
  let domainArray;
  if (domain) {
    domainArray = JSON.parse(domain);
  }
  // Validate Data
  if (!query && query.length < 25) {
    response.message = "Please write a few lines in the query";
    unlink();
    return res.send(response);
  } else if (domainArray.length < 2) {
    toast.warn("Please provide atleast 1 domain tags");
    return false;
  } else if (!body || body.split(" ").length < 25) {
    response.message = "Please give a proper description";
    unlink();
    return res.send(response);
  }

  let QueryGallery = new Array();

  let findQuery = await Queries.findOne({ slug });
  if (oldGallery) QueryGallery = [...oldGallery];

  if (req.files.Queryimages) {
    console.log(req.files.Queryimages);
    let temp = "";
    for (i = 0; i < req.files.Queryimages.length; i++) {
      if (req.files.Queryimages[i].filename) {
        if (process.env.NODE_ENV == "prod")
          temp =
            process.env.APP_URL +
            "/images/query/" +
            req.files.Queryimages[i].filename;
        if (process.env.NODE_ENV == "test")
          temp =
            process.env.APP_TEST_URL +
            "/images/query/" +
            req.files.Queryimages[i].filename;
        if (process.env.NODE_ENV == "dev")
          temp =
            process.env.APP_DEV_URL +
            "/images/query/" +
            req.files.Queryimages[i].filename;
        QueryGallery.push(temp);
      }
    }
  }
  await Queries.findOne({ slug })
    .then((data) => {
      if (data.query != query) {
        newSlug = randomString + "-" + slugify(query, { lower: true });
      } else {
        newSlug = slug;
      }
    })
    .catch((err) => {
      response.errMessage = err.message;
      response.message = "Failed to update Query , please try again";
      return res.status(400).json(response);
    });

  let Query = {
    query,
    body: DOMPurify.sanitize(body),
    images: QueryGallery,
    domain: domainArray,
    openQueryStatus,
    slug: newSlug,
  };

  await Queries.findOneAndUpdate(
    { slug: slug, createdBy: _id },
    { $set: Query },
    { new: true }
  )

    //   Saving Data
    .then((result) => {
      console.log(result.images);
      if (result.createdBy != _id) {
        response.message = "Unauthorized author";
        response.errMessage = undefined;
        return res.status(401).send(response);
      }
      if (oldGallery) {
        console.log("Old", oldGallery);
        for (let i = 0; i < findQuery.images.length; i++) {
          if (!oldGallery.includes(findQuery.images[i])) {
            console.log("New", findQuery.images[i], oldGallery[i]);
            let imageName = findQuery.images[i].split("/");
            let imagePath =
              path.join(__dirname, "../public/images/query/") +
              imageName[imageName.length - 1];
            fs.unlinkSync(imagePath);
          }
        }
      }
      response.success = true;
      response.message = "Query Updated Successfully";
      return res.status(201).json(response);
    })
    .catch((err) => {
      if (req.files.Queryimages) {
        for (i = 0; i < req.files.Queryimages.length; i++) {
          fs.unlinkSync(req.files.Queryimages[i].path);
        }
      }
      console.log(err);
      response.errMessage = err.message;
      response.message = "Failed to Update Query";
      res.status(400).json(response);
    });
};

module.exports.getMyQuery = async (req, res) => {
  const userId = req.user.userId;
  // let { name } = req.query;

  let response = {
    success: false,
    data: { result: "", totalPage: "" },
    message: "",
    errMessage: "",
  };

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const startIndex = (page - 1) * limit;

  try {
    let queries = await Queries.find({ createdBy: userId });
    let searchField;
    const regex = new RegExp(searchField, 'i');

    if (queries) {
      let query = await Queries.find({
        createdBy: userId,
        // query: regex,
      })
        .sort({ createdAt: -1 })
        .select("query body domain images slug createdAt openQueryStatus")
        .populate({
          path: "createdBy",
          select: "name roleModel profile",
          populate: {
            path: "role",
            model: "Student",
            select: "slug",
          },
        })
        .populate({
          path: "comments",
          select: "message date upVotes",
          populate: {
            path: "author",
            select: "name profile roleModel email",
            populate: {
              path: "role",
              select: "slug",
            },
          },
        })
        .populate({
          path: "comments",
          populate: {
            path: "reply",
            select: "message date",
            populate: {
              path: "author",
              select: "name profile roleModel email",
              populate: {
                path: "role",
                select: "slug",
              },
            },
          },
        });
      let result = query;
      if (result.length > 0) {
        totalPage = Math.ceil(result.length / limit);
        result = result.slice(startIndex, page * limit);
        response.success = true;
        response.message = "Your Query";
        response.data.result = result;
        response.data.totalPage = totalPage;
        res.status(200).json(response);
      }
      else {
        response.errMessage = undefined;
        response.data.result = undefined;
        response.data = undefined;
        response.message = "Query not found";
        return res.status(400).json(response);
      }
    }
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};

module.exports.getAQuery = async (req, res) => {
  let { slug } = req.params;
  let filter = req.query.filter;
  let response = {
    success: false,
    data: {
      result: "",
      comments: "",
    },
    message: "",
    errMessage: "",
  };

  try {
    let query = await Queries.findOne({ slug: slug })
      .populate({
        path: "createdBy",
        select: "name roleModel email",
        populate: {
          path: "role",
          select: "slug socialProfile",
        },
      })
      .populate({
        path: "comments",
        select: "message author date upVotes",
        populate: {
          path: "reply",
          select: "message date",
          populate: {
            path: "author",
            select: "name profile roleModel email",
            populate: {
              path: "role",
              select: "slug",
            },
          },
        },
      });
    if (query) {
      query = await query.populate({
        path: "comments.author",
        populate: {
          path: "role",
          select: "slug",
        },
      });
      let result = query;
      let comment = result.comments.reverse();
      if (filter == "liked") {
        for (let i = 0; i < comment.length; i++) {
          for (let j = 0; j < comment.length; j++) {
            if (comment[i].upVotes.length > comment[j].upVotes.length) {
              let temp = comment[i];
              comment[i] = comment[j];
              comment[j] = temp;
            }
          }
        }
      } else if (filter == "oldest") {
        comment = result.comments.reverse();
      }
      response.success = true;
      response.message = "Single Query";
      response.data.result = result;
      response.data.comments = comment;
      res.status(200).json(response);
    } else {
      response.errMessage = undefined;
      response.data.result = undefined;
      response.data = undefined;
      response.message = "Query not found";
      return res.status(200).json(response);
    }
  } catch (err) {
    console.error(err);
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};

module.exports.getAllQuery = async (req, res) => {
  let { name, domain } = req.query;
  let response = {
    success: false,
    data: { result: "", totalPage: "" },
    message: "",
    errMessage: "",
  };

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 12;
  const startIndex = (page - 1) * limit;

  try {
    if (!name) {
      name = "";
    }
    let searchField;
    const regex = new RegExp(searchField, 'i');
    let query = await Queries.find({
      domain: domain,
      openQueryStatus: true,
      query: regex,
    })
      .sort({ createdAt: -1 })
      .select("query body domain createdAt images slug openQueryStatus")
      .populate({
        path: "createdBy",
        select: "name profile roleModel",
        populate: {
          path: "role",
          model: "Student",
          select: "slug",
        },
      })
      .populate({
        path: "comments",
        select: "message date upVotes",
        populate: {
          path: "author",
          select: "name profile roleModel email",
          populate: {
            path: "role",
            select: "slug",
          },
        },
      })
      .populate({
        path: "comments",
        populate: {
          path: "reply",
          select: "message date",
          populate: {
            path: "author",
            select: "name profile roleModel email",
            populate: {
              path: "role",
              select: "slug",
            },
          },
        },
      });

    let result = query;

    if (result.length > 0) {
      totalPage = Math.ceil(result.length / limit);
      result = result.slice(startIndex, page * limit);
      response.success = true;
      response.message = "Your Query";
      response.data.result = result;
      response.data.totalPage = totalPage;
      res.status(200).json(response);
    }
    else {
      response.errMessage = undefined;
      response.data.result = undefined;
      response.data = undefined;
      response.message = "Query not found";
      return res.status(400).json(response);
    }
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    console.log(err);
    res.status(400).json(response);
  }
};

module.exports.deleteQuery = async (req, res) => {
  const { slug } = req.params;
  const userId = req.user.userId;
  let response = {
    success: false,
    message: "",
    errMessage: "",
  };
  const query = await Queries.findOne({ slug, createdBy: userId });
  if (query) {
    Queries.findOneAndDelete({ slug, createdBy: userId })
      .then((results) => {
        if (results) {
          response.success = true;
          response.message = "Query deleted successfully";
          if (results.images) {
            for (let i = 0; i < results.images.length; i++) {
              let imageName = results.images[i].split("/");
              let imagePath =
                path.join(__dirname, "../public/images/query/") +
                imageName[imageName.length - 1];
              fs.unlinkSync(imagePath);
            }
          }
          res.status(200).json(response);
        } else {
          response.message = "Query not found";
          return res.status(400).json(response);
        }
      })
      .catch((err) => {
        console.error(err);
        response.message = "Please try again , failed to delete query";
        response.errMessage = err.message;
        return res.status(400).json(response);
      });
  }
};

module.exports.comments = async (req, res) => {
  const userId = req.user.userId;
  const { slug } = req.params;
  let randomString = nanoid(5);
  let response = { success: false, message: "", errMessage: "" };

  const comment = {
    message: req.body.message,
    author: userId,
    slug: randomString,
  };
  await Queries.findOneAndUpdate(
    { slug: slug },
    { $push: { comments: comment } },
    { new: true }
  )
    .then((result) => {
      if (result) {
        (response.success = true), (response.message = "Comment Posted");
        res.status(200).json(response);
      }
    })
    .catch((err) => {
      response.message = "Error in posting comment";
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};

module.exports.upVoteComment = async (req, res) => {
  let { slug } = req.params;
  const userId = req.user.userId;
  const { upVote, id } = req.body;
  let response = { success: false, message: "", errMessage: "" };

  try {
    if (!upVote) {
      Queries.updateOne(
        { slug: slug, "comments._id": id },
        { $addToSet: { "comments.$.upVotes": userId } }
      )
        .then((result) => {
          if (result) {
            response.success = true;
            response.message = "Comment liked";
            res.status(200).json(response);
          }
        })
        .catch((err) => {
          response.message = "Personal Error Message";
          response.errMessage = err.message;
          res.status(400).json(response);
        });
    } else {
      Queries.updateOne(
        { slug: slug, "comments._id": id },
        { $pull: { "comments.$.upVotes": userId } }
      )
        .then((result) => {
          if (result) {
            response.success = true;
            response.message = "Comment unliked";
            res.status(200).json(response);
          }
        })
        .catch((err) => {
          response.message = "Personal Error Message";
          response.errMessage = err.message;
          res.status(400).json(response);
        });
    }
  } catch (err) {
    response.message = "Error in liking comment";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};

module.exports.reply = async (req, res) => {
  const userId = req.user.userId;
  const { slug } = req.params;
  let response = { success: false, message: "", errMessage: "" };
  let id = req.body.id;
  const reply = {
    message: req.body.message,
    author: userId,
  };
  try {
    await Queries.updateOne(
      { slug: slug, "comments._id": id },
      { $push: { "comments.$.reply": reply } },
      { new: true }
    )
      .then((result) => {
        if (result) {
          (response.success = true), (response.message = "Replied comment");
          res.status(200).json(response);
        }
      })
      .catch((err) => {
        response.message = "Error in replying comment";
        response.errMessage = err.message;
        res.status(400).json(response);
      });
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};

module.exports.deleteComment = async (req, res) => {
  let response = {
    success: false,
    message: "",
    errMessage: "",
  };
  const { slug } = req.params;
  const id = req.body.id;

  try {
    let query = await Queries.findOne({ "comments._id": id });
    if (query) {
      await Queries.findOneAndUpdate(
        { slug: slug },
        { $pull: { comments: { _id: id } } },
        { new: true }
      )
        .then((result) => {
          response.success = true;
          response.message = "Comment deleted successfully";
          return res.status(200).json(response);
        })
        .catch((error) => {
          response.message = "Please try again , failed to delete comment";
          response.errMessage = error.message;
          return res.status(400).json(response);
        });
    } else {
      response.message = "Comment Not Found";
      return res.status(400).json(response);
    }
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};

module.exports.deleteReply = async (req, res) => {
  let response = {
    success: false,
    message: "",
    errMessage: "",
  };
  const { slug } = req.params;
  const { id, id2 } = req.body;
  try {
    let query = await Queries.findOne({ slug: slug, "comments._id": id });
    if (query) {
      await Queries.updateOne(
        { slug: slug, "comments._id": id },
        { $pull: { "comments.$.reply": { _id: id2 } } },
        { new: true }
      )
        .then(() => {
          response.success = true;
          response.message = "Reply deleted successfully";
          return res.status(200).json(response);
        })
        .catch((err) => {
          response.message = "Please try again , failed to delete reply";
          response.errMessage = err.message;
          return res.status(400).json(response);
        });
    } else {
      response.message = "No Reply Found";
      return res.status(400).json(response);
    }
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};
