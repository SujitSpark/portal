require("dotenv").config();
const express = require("express");
const logger = require("morgan");
const path = require("path")
const cookieParser = require('cookie-parser');
const compression = require('compression')

let cookieSecret
if (process.env.NODE_ENV == "prod") cookieSecret = process.env.COOKIE_SECRET;
if (process.env.NODE_ENV == "test") cookieSecret = process.env.COOKIE_TEST_SECRET;
if (process.env.NODE_ENV == "dev") cookieSecret = process.env.COOKIE_DEV_SECRET;

const initMiddleware = (app) => {
  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ extended: false, limit: "2mb" }));
  app.use(express.static(path.join(__dirname, "../public")));
  app.use(express.static('static'))
  app.use(logger("dev"));
  app.use(cookieParser(cookieSecret))
  app.use(compression({ level: 6 }))
};

module.exports = initMiddleware;
