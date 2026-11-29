const Student = require("../models/Student.js");
const User = require("../models/User");
const constant = require("../constant");
let path = require("path");
const fs = require("fs");
const slugify = require("slugify");
const { nanoid } = require("nanoid");
const createDOMPurify = require("dompurify");
const { JSDOM } = require("jsdom");
const DOMPurify = createDOMPurify(new JSDOM("").window);

module.exports.updateStudent = async (req, res) => {
  const userId = req.user.userId;
  let randomString = nanoid(5);
  let response = { success: false, message: "", errMessage: "" };
  try {
    let user = await User.findOne({ _id: userId });
    if (user.roleModel == "Student") {
      const {
        name,
        gender,
        prn,
        branch,
        year,
        body,
        dob,
        github,
        linkedin,
        accomplishments,
        skills,
        oldProfile,
        currentPosition,
        contactNumber,
      } = req.body;

      let githubRegex = new RegExp(
        /(https?:\/\/)?(www\.)?github\.com\/[A-Za-z0-9_.-]{1,30}\/?/g
      );

      let linkedinRegex = new RegExp(
        /http(s)?:\/\/([\w]+\.)?linkedin\.com\/in\/[A-z0-9_-]+\/?/
      );

      let accomplishment;
      if (accomplishments) {
        accomplishment = JSON.parse(accomplishments);
      }

      let skill;
      if (skills) {
        skill = JSON.parse(skills);
      }

      if (gender && !constant.gender.includes(gender)) {
        response.message = "Please select a gender";
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.send(response);
      } else if (!(prn.length == 8 || prn.length == 9)) {
        response.message = "Please provide appropriate PRN";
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
      } else if (!constant.year.includes(year)) {
        response.message = "Please enter a valid year";
        if (req.file) {~
          fs.unlinkSync(req.file.path);
        }
        return res.send(response);
      } else if (github && !github.match(githubRegex)) {
        response.message = "Please enter a valid github link";
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.send(response);
      } else if (linkedin && !linkedin.match(linkedinRegex)) {
        response.message = "Please enter a valid linkedin link";
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.send(response);
      } else if (contactNumber && contactNumber.length !== 10) {
        response.message = "Please provide appropriate contact no.";
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        return res.send(response);
      }

      let profile;
      if (req.file) {
        console.log(req.file);
        if (process.env.NODE_ENV == "prod")
          profile =
            process.env.APP_URL + "/images/student/" + req.file.filename;
        if (process.env.NODE_ENV == "test")
          profile =
            process.env.APP_TEST_URL + "/images/student/" + req.file.filename;
        if (process.env.NODE_ENV == "dev")
          profile =
            process.env.APP_DEV_URL + "/images/student/" + req.file.filename;
      } else if (oldProfile) {
        profile = oldProfile;
      }

      const result = await Student.findOne({ createdBy: userId }).select(
        "slug"
      );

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

      const updatedStudent = {
        gender,
        prn,
        branch,
        year,
        body: DOMPurify.sanitize(body),
        dob,
        socialProfile: {
          github,
          linkedin,
        },
        accomplishments: accomplishment,
        skills: skill,
        slug: newSlug,
        currentPosition,
        contactNumber,
      };

      await User.findOneAndUpdate(
        { _id: userId },
        { $set: updatedUser },
        { new: true }
      );

      const student = await Student.findOneAndUpdate(
        { createdBy: userId },
        { $set: updatedStudent },
        { new: true }
      );

      if (oldProfile && profile != oldProfile) {
        let imageName = oldProfile.split("/");
        let imagePath =
          path.join(__dirname, "../public/images/student/") +
          imageName[imageName.length - 1];
        fs.unlink(imagePath, (err) => {
          if (err) {
            // console.error(err);
            return;
          } else {
          }
        });
      }
      response.slug = student.slug;
      response.success = true;
      response.message = "Student updated successfully";
      res.status(201).json(response);
    } else {
      response.message = "Not a student";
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

module.exports.getStudent = async (req, res) => {
  const { slug } = req.params;
  let response = { success: false, message: "", errMessage: "", data: "" };
  await Student.findOne({ slug: slug })
    .populate([
      { path: "createdBy", select: "name email profile" },
      { path: "winner.event", select: "name image slug" },
      {
        path: "teams.teamName",
        select: "name profile role",
        populate: {
          path: "role",
          model: "Team",
          select: "slug ",
        },
      },
    ])
    .then((result) => {
      if (result) {
        response.success = true;
        response.data = result;
        res.status(200).json(response);
      } else {
        response.message = "Student not found. Please try again";
        return res.status(400).json(response);
      }
    })
    .catch((err) => {
      response.message = "Something went wrong!";
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};
