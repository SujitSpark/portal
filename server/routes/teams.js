const express = require("express");
const router = express.Router();
const Controller = require("../controllers/teams");
const { upload, setDestination } = require("../middlewares/image");
const validate = require("../middlewares/validation");
const security = require("../middlewares/jwtToken");
// const compress = require("../middlewares/compression");

router.get("/:slug", Controller.getTeam);

router.put(
  "/:slug",
  security.isAuth,
  security.checkRole(["Team"]),
  setDestination("./public/images/team/"),
  upload.fields([
    {
      name: "backcover",
      maxCount: 1,
    },
    {
      name: "gallery",
      maxCount: 5,
    },
    {
      name: "profile",
      maxCount: 1,
    },
  ]),
  validate,
  Controller.teamUpdate
  // compress
);

router.get("/", Controller.getAllTeam);

router.post(
  "/teamMember/:slug",
  security.isAuth,
  security.checkRole(["Team"]),
  Controller.addTeamMember
);

router.delete(
  "/teamMember/:slug",
  security.isAuth,
  security.checkRole(["Team"]),
  Controller.deleteTeamMember
);

router.put(
  "/teamMember/:slug",
  security.isAuth,
  security.checkRole(["Team"]),
  Controller.updateTeamMember
);

module.exports = router;
