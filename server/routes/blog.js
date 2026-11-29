const express = require("express");
const router = express.Router();
const Controller = require("../controllers/blog");
const { upload, setDestination } = require("../middlewares/image");
const validate = require("../middlewares/validation");
const security = require("../middlewares/jwtToken");
// const compress = require("../middlewares/compression");

router.post(
  "/",
  security.isAuth,
  security.checkRole(["Team", "Student", "Alumni"]),
  setDestination("./public/images/blog/"),
  upload.single("image"),
  validate,
  Controller.createBlog
  // compress
);

router.get("/all", Controller.getAllBlogs);

router.get("/my", security.isAuth,  security.checkRole(["Team" , "Student", "Alumni"]), Controller.getMyBlog);

router.get("/:slug", Controller.singleBlog);

router.put(
  "/:slug",
  security.isAuth,
  security.checkRole(["Team" , "Student", "Alumni"]),
  setDestination("./public/images/blog/"),
  upload.single("image"),
  validate,
  Controller.updateBlog
  // compress
);

router.delete("/:slug", security.isAuth,  security.checkRole(["Team" , "Student", "Alumni"]), Controller.deleteBlog);

router.post("/comment/:slug", security.isAuth, Controller.comment);

router.delete("/deletecomment/:slug", security.isAuth, Controller.deletecomment);

router.put("/likes/:slug", security.isAuth, Controller.likeBlog);

module.exports = router;
