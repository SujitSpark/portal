const express = require("express");
const router = express.Router();
const Controller = require("../controllers/alumni");
const { isAuth, checkRole } = require("../middlewares/jwtToken");
const { upload, setDestination } = require("../middlewares/image");
const validate = require("../middlewares/validation");

router.post("/", Controller.alumniReg);

router.put(
  "/update",
  isAuth,
  setDestination("./public/images/alumni/"),
  upload.single("profile"),
  validate,
  Controller.updateAlumni
);

router.get(
  "/profile/:slug",
  isAuth,
  checkRole(["Alumni", "Student","AlumniAdmin"]),
  Controller.getProfile
);

router.get(
  "/getAllAlumni",
  // isAuth,
  // checkrole(["AlumniAdmin"]),
  Controller.getAllAlumni
);

router.post(
  "/createQuery",
  isAuth,
  checkRole(["Student"]),
  setDestination("./public/images/query/"),
  upload.fields([
    {
      name: "Queryimages",
      maxCount: 5,
    },
  ]),
  Controller.createQuery
);

router.put(
  "/updateQuery/:slug",
  isAuth,
  checkRole(["Student"]),
  setDestination("./public/images/query/"),
  upload.fields([
    {
      name: "Queryimages",
      maxCount: 5,
    },
  ]),
  Controller.updateQuery
);

router.get("/myQuery", isAuth, checkRole(["Student"]), Controller.getMyQuery);

router.get(
  "/singleQuery/:slug",
  isAuth,
  checkRole(["Student", "Alumni","AlumniAdmin"]),
  Controller.getAQuery
);

router.get(
  "/getQuery",
  isAuth,
  checkRole(["Student", "Alumni","AlumniAdmin"]),
  Controller.getAllQuery
);

router.delete(
  "/queryDelete/:slug",
  isAuth,
  checkRole(["Student"]),
  Controller.deleteQuery
);

router.post(
  "/comment/:slug",
  isAuth,
  checkRole(["Student", "Alumni"]),
  Controller.comments
);

router.put(
  "/upVote/:slug",
  isAuth,
  checkRole(["Student","Alumni"]),
  Controller.upVoteComment
);

router.post(
  "/reply/:slug",
  isAuth,
  checkRole(["Student","Alumni"]),
  Controller.reply
);

router.delete(
  "/deleteComment/:slug",
  isAuth,
  checkRole(["Student","Alumni"]),
  Controller.deleteComment
);

router.delete(
  "/deleteReply/:slug",
  isAuth,
  checkRole(["Student", "Alumni"]),
  Controller.deleteReply
);

module.exports = router;
