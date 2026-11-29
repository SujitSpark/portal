const express = require("express");
const router = express.Router();
const Controller = require("../controllers/explore");
const security = require("../middlewares/jwtToken");

router.get("/", security.isAuth,  security.checkRole(["Team" , "Student", "Alumni","AlumniAdmin"]), Controller.getExplore);
router.get("/search", security.isAuth,  security.checkRole(["Team" , "Student", "Alumni","AlumniAdmin"]), Controller.searchExplore);

module.exports = router;
