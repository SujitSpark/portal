const express = require("express");
const router = express.Router();
const Controller = require("../controllers/notes");
const security = require("../middlewares/jwtToken");

router.post(
  "/",
  security.isAuth,
  security.checkRole(["Student"]),
  Controller.notesUpload
);
router.get(
  "/",
  security.isAuth,
  security.checkRole(["Student"]),
  Controller.getNotes
);
router.get(
  "/my-uploads",
  security.isAuth,
  security.checkRole(["Student"]),
  Controller.myNotes
);
router.delete(
  "/:id",
  security.isAuth,
  security.checkRole(["Student"]),
  Controller.notesDelete
);

module.exports = router;
