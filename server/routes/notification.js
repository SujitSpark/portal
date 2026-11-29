const express = require("express");
const router = express.Router();
const { isAuth, checkRole } = require("../middlewares/jwtToken");
const notifications = require("../controllers/notification");

router.post("/createNotification", 
isAuth, 
notifications.createNotification);


router.get(
  "/getAllNotifications",
  isAuth,
  checkRole(["Team", "Student", "Alumni"]),
  notifications.getAllNotifications
);

router.put(
  "/updateStatus",
  isAuth,
  checkRole(["Team", "Student", "Alumni"]),
  notifications.updateStatus
);

router.delete(
  "/:slug",
  isAuth,
  checkRole(["Team", "Student", "Alumni"]),
  notifications.deleteNotification
);

module.exports = router;
