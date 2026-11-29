const express = require("express");
const router = express.Router();
const developer = require("../controllers/developer");
const security = require("../middlewares/jwtToken");

router.post("/", security.isDeveloper, developer.teamRegistration);
router.post("/register", 
// security.isDeveloper,
 developer.roleRegistration);
router.get("/getDeveloper", developer.getDevelopers);
router.post("/addDeveloper", security.isDeveloper, developer.addDevelopers);
router.post(
  "/deleteDeveloper",
  security.isDeveloper,
  developer.deleteDevelopers
);
router.post("/addCoreMember", developer.addCoreMember);
router.delete("/deleteCoreMember", developer.deleteCoreMember);
router.get("/getCoreMembers", developer.getCoreMembers);

// router.post("/change",developer.portal);
// router.post("/change2",developer.deleteAllTMLEvents);
module.exports = router;
