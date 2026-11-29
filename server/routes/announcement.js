const express = require("express");
const router = express.Router();
const announcement = require("../controllers/announcement");
const { upload, setDestination } = require("../middlewares/image");
const validate = require("../middlewares/validation");
const { isAuth, checkRole } = require("../middlewares/jwtToken");
// const compress = require("../middlewares/compression");

router.post(
  "/",
  isAuth,
  checkRole(["Team", "Council", "Alumni" ]),
  setDestination("./public/images/announcement/"),
  upload.single("image"),
  validate,
  announcement.createAnnouncement
  // compress
);

router.delete(
  "/:slug",
  isAuth,
  checkRole(["Team", "Council", "Alumni"]),
  announcement.deleteAnnouncement
);


router.put(
  "/:slug",
  isAuth,
  checkRole(["Team", "Council", "Alumni"]),
  setDestination("./public/images/announcement/"),
  upload.single("image"),
  validate,
  announcement.updateAnnouncement
  // compress
);

router.get("/all", isAuth, announcement.getAllAnnouncement);

router.get(
  "/my",
  isAuth,
  checkRole(["Team", "Council", "Alumni"]),
  announcement.getMyAnnouncement
);

router.get(
  "/:slug",
  isAuth,
  checkRole(["Team", "Council", "Alumni"]),
  announcement.singleAnnouncement
);

module.exports = router;
