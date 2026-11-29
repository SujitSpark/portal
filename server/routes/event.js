const security = require("../middlewares/jwtToken");
const express = require("express");
const router = express.Router();
const Controller = require("../controllers/event");
const { upload, setDestination } = require("../middlewares/image");
const validate = require("../middlewares/validation");

router.post(
  "/",
  security.isAuth,
  security.checkRole(["Team"]),
  setDestination("./public/images/events/"),
  upload.single("image"),
  validate,
  Controller.eventCreate
); 
router.get("/all", Controller.getEvent);
router.put(
  "/:slug",
  security.isAuth,
  security.checkRole(["Team"]),
  setDestination("./public/images/events/"),
  upload.single("image"),
  validate,
  Controller.eventUpdate
);
router.delete(
  "/:slug",
  security.isAuth,
  security.checkRole(["Team"]),
  Controller.eventDelete
);
router.get(
  "/my",
  security.isAuth,
  security.checkRole(["Team"]),
  Controller.getMyEvent
);
router.get("/:slug", Controller.eventSingle);
router.post(
  "/:slug",
  security.isAuth,
  security.checkRole(["Team"]),
  Controller.eventWinnersCreate
);
router.delete(
  "/winner/:slug",
  security.isAuth,
  security.checkRole(["Team"]),
  Controller.deleteWinner
);

module.exports = router;
