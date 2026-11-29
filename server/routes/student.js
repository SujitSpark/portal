const express = require("express");
const router = express.Router();
const student = require("../controllers/student");
const { upload, setDestination } = require("../middlewares/image");
const validate = require("../middlewares/validation");
const { isAuth, checkRole } = require("../middlewares/jwtToken");

router.put(
  "/",
  isAuth,
  checkRole(["Student"]),
  setDestination("./public/images/student/"),
  upload.single("profile"),
  validate,
  student.updateStudent
);

router.get("/:slug", isAuth, checkRole(["Student" , "Team", "Alumni"]), student.getStudent);

module.exports = router;
