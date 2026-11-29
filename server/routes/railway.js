const express = require("express");
const router = express.Router();
const Controller = require("../controllers/railway");
const security = require("../middlewares/jwtToken");

router.post(
  "/",
  security.isAuth,
  security.checkRole(["Student"]),
  Controller.applyConcession
);

router.get(
  "/",
  security.isAuth,
  security.checkRole(["Railway"]),
  Controller.getApplication
);

router.get(
  "/my",
  security.isAuth,
  security.checkRole(["Student"]),
  Controller.getMyApplication
);

router.get(
  "/admin/:id",
  security.isAuth,
  security.checkRole(["Railway"]),
  Controller.getDeliveredConcession
);

router.get(
  "/admin/applications/all",
  security.isAuth,
  security.checkRole(["Railway"]),
  Controller.getAllApplication
);

router.post(
  "/accept/:id",
  security.isAuth,
  security.checkRole(["Railway"]),
  Controller.acceptConcession
);

router.post(
  "/reject/:id",
  security.isAuth,
  security.checkRole(["Railway"]),
  Controller.rejectConcession
);

router.post(
  "/delivered/:id",
  security.isAuth,
  security.checkRole(["Railway"]),
  Controller.deliveredConcession
);

router.get(
  "/download/",
  Controller.downloadData
);

router.put(
  "/",
  security.isAuth,
  security.checkRole(["Student"]),
  Controller.updateConcession
);

router.delete(
  "/",
  security.isAuth,
  security.checkRole(["Student"]),
  Controller.deleteConcession
);

router.get(
  "/pending",
  security.isAuth,
  security.checkRole(["Student"]),
  Controller.getPendingApplication
);


module.exports = router;
