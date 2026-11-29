const { nanoid } = require("nanoid");
const axios = require("axios").default;
const { OAuth2Client } = require("google-auth-library");
const mongoose = require("mongoose");
const constant = require("../constant");
const User = require("../models/User");
const Student = require("../models/Student");
const client = new OAuth2Client();
const {
  createAccessToken,
  createRefreshToken,
} = require("../middlewares/jwtToken");
const { verify } = require("jsonwebtoken");
const slugify = require("slugify");
const nodemailer = require("nodemailer");

module.exports.registration = async (req, res) => {
  const _id = mongoose.Types.ObjectId();
  let randomString = nanoid(5),
    service;
  let response = {
    success: false,
    message: "",
  };
  const { name, email, prn, branch, year, gender, dob } = req.body;
  const validateEduId = (url) => {
    let pattern = /^[a-zA-Z0-9._%+-]+@gst\.sies\.edu\.in$/;
    return pattern.test(url);
  };

  const validateGstId = (url) => {
    let pattern = /^[a-zA-Z0-9._%+-]+@siesgst\.ac\.in$/;
    return pattern.test(url);
  };

  if (gender && !constant.gender.includes(gender)) {
    response.message = "Please select a gender";
    return res.status(400).json(response);
  } else if (!(prn.length == 8 || prn.length == 9)) {
    response.message = "Please provide appropriate PRN";
    return res.status(400).json(response);
  } else if (!constant.branch.includes(branch)) {
    response.message = "Please enter a valid branch";
    return res.status(400).json(response);
  } else if (!constant.year.includes(year)) {
    response.message = "Please enter a valid year";
    return res.status(400).json(response);
  } else if (!validateEduId(email) && !validateGstId(email)) {
    response.message = "Please enter gst or edu id";
    return res.status(400).json(response);
  } else if (!dob) {
    response.message = "Please enter your date of birth";
    return res.status(400).json(response);
  }

  try {
    const checkUser = await User.findOne({ email });
    if (checkUser) {
      response.message = "Email has already been registered";
      return res.status(400).json(response);
    }
    let student = new Student({
      createdBy: _id,
      prn,
      branch,
      year,
      gender,
      dob,
      slug: randomString + "-" + slugify(name, { lower: true }),
      socialProfile: { github: null, linkedin: null },
      currentPosition: null,
    });
    const role = await student.save();
    let user = new User({
      _id,
      name,
      email,
      role: role._id,
      roleModel: "Student",
    });
    const data = await user.save();
    if (data && role) {
      response.success = true;
      response.message = "Registered successfully";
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

module.exports.google = async (req, res) => {
  const { token } = req.body;
  let response = {
    success: false,
    message: "",
  };
  let audience;

  try {
    if (process.env.NODE_ENV === "dev") audience = process.env.OAUTH_DEV_ID;
    else if (process.env.NODE_ENV === "prod") audience = process.env.OAUTH_ID;
    else if (process.env.NODE_ENV === "test")
      audience = process.env.OAUTH_TEST_ID;
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: [audience, process.env.OAUTH_APP_DEV_ID],
    });

    const { email } = ticket.getPayload();
    let user = await User.findOne({ email: email }).select(
      "profile name email roleModel role isEventHead"
    );

    if (user) {
      // Only populate role for models that have a role collection
      const rolesWithoutModel = ["Council", "Railway", "RegDesk", "AlumniAdmin", "Faculty1", "Faculty2", "Faculty3", "Faculty4"];
      if (!rolesWithoutModel.includes(user.roleModel)) {
        user = await user.populate({
          path: "role",
          model: user.roleModel,
          select: "slug",
        });
      }
      response.success = true;
      response.data = user;
      response.accessToken = createAccessToken(user);
      response.refreshToken = createRefreshToken(user);
      res.cookie("jwt", response.refreshToken, {
        maxAge: 1000 * 60 * 60 * 24 * 30,
        httpOnly: true,
        signed: true,
        secure: process.env.NODE_ENV === "prod" ? true : false,
        path: "/api/v1/auth/refresh",
      });
      console.log(response.accessToken);
      return res.status(200).json(response);
    } else {
      response.message = "Please register to sign in";
      return res.status(400).json(response);
    }
  } catch (err) {
    response.errorMessage = err.message;
    response.message = "Failed to sign in , please try again";
    return res.status(400).json(response);
  }
};

module.exports.outlook = async (req, res) => {
  const { token } = req.body;
  let response = {
    success: false,
    message: "",
  };

  try {
    const result = await axios({
      method: "get",
      url: "https://graph.microsoft.com/v1.0/me/",
      headers: { Authorization: `Bearer ${token}` },
    });

    const { mail } = result.data;
    
    let user = await User.findOne({ email: mail.toLowerCase() }).select(
      "profile name email roleModel role isEventHead"
    );

    if (user) {
      // Only populate role for models that have a role collection
      const rolesWithoutModel = ["Council", "Railway", "RegDesk", "AlumniAdmin", "Faculty1", "Faculty2", "Faculty3", "Faculty4"];
      if (!rolesWithoutModel.includes(user.roleModel)) {
        user = await user.populate({
          path: "role",
          model: user.roleModel,
          select: "slug",
        });
      }
      response.success = true;
      response.data = user;
      response.accessToken = createAccessToken(user);
      response.refreshToken = createRefreshToken(user);
      res.cookie("jwt", response.refreshToken, {
        maxAge: 1000 * 60 * 60 * 24 * 30,
        httpOnly: true,
        signed: true,
        secure: process.env.NODE_ENV === "prod" ? true : false,
        path: "/api/v1/auth/refresh",
      });
      console.log(response.accessToken);
      return res.status(200).json(response);
    } else {
      response.message = `${mail} is not register with Portal`;
      return res.status(400).json(response);
    }
  } catch (err) {
    response.errorMessage = err.message;
    response.message = "Failed to sign in , please try again";
    return res.status(400).json(response);
  }
};

module.exports.refreshToken = async (req, res) => {
  let token;
  const authorization = req.header("Authorization");
  const { jwt } = req.signedCookies;
  let response = { success: false, accessToken: "" };
  if (jwt) token = jwt;
  else if (authorization) {
    const appJwt = authorization.split(" ")[1];
    token = appJwt;
  } else {
    res.message = "unauthorized token not received";
    return res.status(401).send(response);
  }

  let secret;
  if (process.env.NODE_ENV == "prod") secret = process.env.REFRESH_TOKEN_SECRET;
  if (process.env.NODE_ENV == "test")
    secret = process.env.REFRESH_TOKEN_TEST_SECRET;
  if (process.env.NODE_ENV == "dev")
    secret = process.env.REFRESH_TOKEN_DEV_SECRET;

  try {
    const payload = verify(token, secret);
    let user = await User.findOne({ _id: payload.userId })
      .select("name profile email roleModel role isEventHead");
    
    // Only populate role for models that have a role collection
    const rolesWithoutModel = ["Council", "Railway", "RegDesk", "AlumniAdmin", "Faculty1", "Faculty2", "Faculty3", "Faculty4"];
    if (user && !rolesWithoutModel.includes(user.roleModel)) {
      user = await user.populate({ path: "role", model: user.roleModel, select: "slug" });
    }
    if (!user) {
      response.message = "user not found";
      return res.send(response);
    }
    response.data = user;
    response.refreshToken = createRefreshToken(user);
    res.cookie("jwt", response.refreshToken, {
      maxAge: 1000 * 60 * 60 * 24 * 30,
      httpOnly: true,
      signed: true,
      secure: process.env.NODE_ENV === "prod" ? true : false,
      path: "/api/v1/auth/refresh",
    });
    response.success = true;
    response.accessToken = createAccessToken(user);
    return res.status(200).send(response);
  } catch (err) {
    response.errMessage = err.message;
    return res.send(response);
  }
};

module.exports.logout = async (req, res) => {
  let response = { success: false, message: "" };
  try {
    res.clearCookie("jwt", { path: "/api/v1/auth/refresh" });
    response.success = true;
    response.message = "User successfully logged out";
    return res.status(200).send(response);
  } catch (err) {
    response.message = err.message;
    return res.send(response);
  }
};

module.exports.tpaLogin = async (req, res) => {
  const { token } = req.body;
  let response = {
    success: false,
    message: "",
  };

  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.OAUTH_ALUMNI_DEV_ID,
    });

    const { email } = ticket.getPayload();
    let user = await User.findOne({ email: email });

    if (user) {
      user = await user.populate({
        path: "role",
        model: user.roleModel,
        select: [
          "prn",
          "branch",
          "gender",
          "year",
          "dob",
          "contactNumber",
          "body",
        ],
      });
      response.success = true;
      response.data = user;
      return res.status(200).json(response);
    } else {
      response.message = "Please register on portal to sign in";
      return res.status(400).json(response);
    }
  } catch (err) {
    response.errorMessage = err.message;
    response.message = "Failed to sign in , please try again";
    return res.status(400).json(response);
  }
};
