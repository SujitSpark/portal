const express = require("express");
const router = express.Router();
const Controller = require("../controllers/dashboard");
const security = require("../middlewares/jwtToken");

router.get(
  "/",
  security.isAuth,
  security.checkRole(["Team", "AlumniAdmin"]),
  Controller.getDashboard
);

// router.get(
//   "/getAlumniAdminDashboard",
//   // security.isAuth,
//   // security.checkRole(["AlumniAdmin"]),  
//   Controller.getAlumniAdminDashboard
// );

module.exports = router;
