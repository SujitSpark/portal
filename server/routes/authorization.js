const express = require("express");
const router = express.Router();
const authorization = require("../controllers/authorization");

router.post("/google", authorization.google);
router.post("/outlook", authorization.outlook);
router.post("/", authorization.registration);
router.post("/refresh", authorization.refreshToken);
router.get("/logout", authorization.logout);
router.post("/tpaLogin", authorization.tpaLogin);

module.exports = router;