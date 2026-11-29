const express = require("express");
const router = express.Router();
const attendanceTracker = require("../controllers/attendanceTracker");
const { isAuth } = require("../middlewares/jwtToken");

router.post(
    "/createSubject",
    isAuth,
    attendanceTracker.createSubject
);

router.put(
    "/updateSubject/:slug",
    attendanceTracker.updateSubject
);

router.get(
  "/getSubject",
  isAuth,
  attendanceTracker.getSubject
);

router.delete(
  "/:slug",
  attendanceTracker.deleteSubject
);
  
module.exports = router;
