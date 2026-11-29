// const security = require("../middlewares/jwtToken");
const express = require("express");
const router = express.Router();
const Controller = require("../controllers/tml");
const security = require("../middlewares/jwtToken");
const { upload, setDestination } = require("../middlewares/image");
const validate = require("../middlewares/validation");
const { uploadExcel, setLocation } = require("../middlewares/leaderboard");

router.post(
  "/",
  security.isAuth,
  security.checkRole(["Team"]),
  setDestination("./public/images/events/"),
  upload.single("image"),
  validate,
  Controller.eventTmlCreate
);

router.put(
  "/:slug",
  security.isAuth,
  security.checkRole(["Team"]),
  setDestination("./public/images/events/"),
  upload.single("image"),
  validate,
  Controller.eventTmlUpdate
);

router.get("/", Controller.getTmlEvents);
router.post(
  "/register/gstain/:slug",
  security.isAuth,
  security.checkRole(["Student"]),
  Controller.gstianRegistration
  
);
router.delete(
  "/unregister/gstain/:id",
  security.isAuth,
  security.checkEventHead(),
  Controller.gstianUnRegistration
);

router.delete(
  "/deleteTml/:slug",
  security.isAuth,
  security.checkRole(["Team"]),
  Controller.tmlEventDelete
)

router.get(
  "/participatedIn",
  security.isAuth,
  security.checkRole(["Student"]),
  Controller.participatedIn
);

router.get(
  "/participants/:slug",
  security.isAuth,
  security.checkRole(["RegDesk"]),
  Controller.getParticipants
);

router.post(
  "/register/nonGstain",
  security.isAuth,
  security.checkEventHead(),
  Controller.registerNonGstain
);

router.put(
  "/approve/:id",
  security.isAuth,
  security.checkRole(["RegDesk"]),
  Controller.registrationApprove
);

router.put(
  "/payment/:id",
  security.isAuth,
  security.checkEventHead(),
  Controller.updatePayment
);

router.put(
  "/playerStatus/:id",
  security.isAuth,
  security.checkEventHead(),
  Controller.updatePlayerStatus
);

router.get(
  "/eventHead",
  security.isAuth,
  security.checkEventHead(),
  Controller.getEventHead
);

router.get(
  "/checkRegistration/:slug",
  security.isAuth,
  security.checkRole(["Student", "RegDesk", "Team"]),
  Controller.checkRegistration
);

router.post(
  "/lakshya/scoreboard/dashboard",
  security.isAuth,
  security.checkRole(["Team"]),
  setLocation("./public/leaderboard/"),
  uploadExcel.single("file"),
  Controller.uploadExcel
);

router.get("/lakshya/scoreboard", Controller.getLeaderboard);

router.get(
  "/download/:slug",
  security.isAuth,
  security.checkEventHead(),
  Controller.downloadEventHeadData
);

router.post(
  "/groupreg/",
  security.isAuth,
  security.checkRole(["Student"]),
  Controller.groupRegistration
);

router.post(
  "/nongstian/groupreg/",
  security.isAuth,
  security.checkRole(["Student"]),
  Controller.nonGstianGroupRegistration
);

module.exports = router;
