require("dotenv").config({ path: "env" });
const { sign, verify } = require("jsonwebtoken");
const { token } = require("morgan");
const User = require("../models/User");

module.exports.createAccessToken = (User) => {
  let secret;
  if (process.env.NODE_ENV == "prod") secret = process.env.ACCESS_TOKEN_SECRET;
  if (process.env.NODE_ENV == "test")
    secret = process.env.ACCESS_TOKEN_TEST_SECRET;
  if (process.env.NODE_ENV == "dev")
    secret = process.env.ACCESS_TOKEN_DEV_SECRET;

  const token = sign({ userId: User.id, role: User.roleModel }, secret, {
    expiresIn: "15m",
  });
  return token;
};

module.exports.createRefreshToken = (User) => {
  let secret;
  if (process.env.NODE_ENV == "prod") secret = process.env.REFRESH_TOKEN_SECRET;
  if (process.env.NODE_ENV == "test")
    secret = process.env.REFRESH_TOKEN_TEST_SECRET;
  if (process.env.NODE_ENV == "dev")
    secret = process.env.REFRESH_TOKEN_DEV_SECRET;

  const token = sign({ userId: User._id }, secret, {
    expiresIn: "15d",
  });
  return token;
};

module.exports.isAuth = (req, res, next) => {
  const authorization = req.header("Authorization");
  let user = {};
  let response = { success: false, message: "" };
  let secret;
  if (process.env.NODE_ENV == "prod") secret = process.env.ACCESS_TOKEN_SECRET;
  if (process.env.NODE_ENV == "test")
    secret = process.env.ACCESS_TOKEN_TEST_SECRET;
  if (process.env.NODE_ENV == "dev")
    secret = process.env.ACCESS_TOKEN_DEV_SECRET;

  if (!authorization) {
    response.message = "Not authorized";
    return res.status(401).send(response);
  }
  try {
    const token = authorization.split(" ")[1];
    verify(token, secret, function (err, decoded) {
      if (err) throw err;
      user = decoded;
    });
    req.user = user;
  } catch (err) {
    response.message = "Not authenticated";
    return res.status(401).send(response);
  }
  return next();
};

module.exports.isDeveloper = (req, res, next) => {
  const { password } = req.body;
  let response = { success: false, message: "" };
  let secretPassword;
  if (process.env.NODE_ENV == "dev" || process.env.NODE_ENV == "test")
    secretPassword = process.env.DEVELOPER_DEV_PASSWORD;
  if (process.env.NODE_ENV == "prod")
    secretPassword = process.env.DEVELOPER_PASSWORD;
  if (!password || password != secretPassword) {
    response.message = "Not Authorized";
    return res.status(401).json(response);
  }
  return next();
};

module.exports.checkRole = (roles) => {
  return (req, res, next) => {
    let response = { success: false, message: "" };
    if (roles.includes(req.user.role)) return next();
    response.message = "Oops , you cannot access this page";
    return res.status(401).send(response);
  };
};

module.exports.checkEventHead = () => {
  return async (req, res, next) => {
    let response = { success: false, message: "" };
    try {
      let auth = await User.findOne({
        _id: req.user.userId,
        roleModel: "Student",
      }).populate("role");
      if (auth.isEventHead) {
        req.tmlEventId = auth.role.tmlEventId;
        return next();
      }
      response.message = "Oops , you cannot access this page";
      return res.status(401).send(response);
    } catch (err) {
      response.message = "Something went wrong. Please try again.";
      res.status(400).json(response);
    }
  };
};
