const express = require("express");
const router = express.Router();
const Controller = require("../controllers/report");
const security = require("../middlewares/jwtToken");

router.get(
  "/",
  security.isAuth,
  security.checkRole(["Council", "Team"]),
  Controller.getReport
);

router.put(
  "/approve/:id",
  security.isAuth,
  security.checkRole(["Council"]),
  Controller.approveReport
);

router.put(
  "/reject/:id",
  security.isAuth,
  security.checkRole(["Council"]),
  Controller.rejectReport
);

module.exports = router;
