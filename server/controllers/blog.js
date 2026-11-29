const Blog = require("../models/Blog");
const User = require("../models/User");
let path = require("path");
const fs = require("fs");
const slugify = require("slugify");
const { nanoid } = require("nanoid");
const createDOMPurify = require("dompurify");
const { JSDOM } = require("jsdom");
const { nextTick } = require("process");
const DOMPurify = createDOMPurify(new JSDOM("").window);

module.exports.createBlog = async (req, res, next) => {
  const userId = req.user.userId;
  let randomString = nanoid(5);
  let response = { success: false, message: "" };

  const { title, body, tags } = req.body;
  const tagArray = JSON.parse(tags);

  if (!title) {
    response.message = "Please provide a title to the Blog";
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.send(response);
  } else if (!body) {
    response.message = "Please write a few lines in the blog";
    fs.unlinkSync(req.file.path);
    return res.send(response);
  } else if (!tags) {
    response.message = "Please add tags to your blog";
    fs.unlinkSync(req.file.path);
    return res.send(response);
  } else if (!req.file) {
    response.message = "Please upload the image";
    return res.status(400).json(response);
  }

  let image;
  if (req.file) {
    if (req.file.originalName != "") {
      if (process.env.NODE_ENV == "prod")
        image = process.env.APP_URL + "/images/blog/" + req.file.filename;
      if (process.env.NODE_ENV == "test")
        image = process.env.APP_TEST_URL + "/images/blog/" + req.file.filename;
      if (process.env.NODE_ENV == "dev")
        image = process.env.APP_DEV_URL + "/images/blog/" + req.file.filename;
    }
  }

  let blog = new Blog({
    title,
    body: DOMPurify.sanitize(body),
    image,
    createdBy: userId,
    tags: tagArray,
    slug: randomString + "-" + slugify(title, { lower: true }),
  });
  //   Saving Data
  await blog
    .save()
    .then((result) => {
      let response = { success: false, message: "" };
      if (result) {
        response.success = true;
        response.message = "Blog created successfully";
        return res.status(201).json(response);
        // return next();
      }
    })
    .catch((err) => {
      let response = { success: false, message: "", errMessage: "" };
      response.errMessage = err.message;
      response.message = "Error in creating blog";
      res.status(400).json(response);
    });
};

module.exports.updateBlog = async (req, res, next) => {
  const { slug } = req.params;
  const userId = req.user.userId;
  let randomString = nanoid(5);
  let response = { success: false, message: "", errMessage: "" };
  let newSlug;

  const { title, body, tags, oldImage } = req.body;
  const tagArray = JSON.parse(tags);

  if (!title) {
    response.message = "Please provide a title to the Blog";
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.send(response);
  } else if (!body) {
    response.message = "Please write a few lines in the blog";
    fs.unlinkSync(req.file.path);
    return res.send(response);
  } else if (!tags) {
    response.message = "Please add tags to your blog";
    fs.unlinkSync(req.file.path);
    return res.send(response);
  }

  if (req.file) {
    if (process.env.NODE_ENV == "prod")
      image = process.env.APP_URL + "/images/blog/" + req.file.filename;
    if (process.env.NODE_ENV == "test")
      image = process.env.APP_TEST_URL + "/images/blog/" + req.file.filename;
    if (process.env.NODE_ENV == "dev")
      image = process.env.APP_DEV_URL + "/images/blog/" + req.file.filename;
  } else {
    image = oldImage;
  }

  await Blog.findOne({ slug })
    .then((data) => {
      if (data.title != title) {
        newSlug = randomString + "-" + slugify(title, { lower: true });
      } else {
        newSlug = slug;
      }
    })
    .catch((err) => {
      response.errMessage = err.message;
      response.message = "Failed to update blog , please try again";
      return res.status(400).json(response);
    });

  let updateBlog = {
    title,
    body: DOMPurify.sanitize(body),
    image,
    tags: tagArray,
    slug: newSlug,
  };

  await Blog.findOneAndUpdate(
    { slug: slug, createdBy: userId },
    { $set: updateBlog },
    { new: true }
  )
    .then((result) => {
      if (result.createdBy != userId) {
        response.message = "Unauthorized author";
        response.errMessage = undefined;
        res.status(500).send(response);
      }
      if (image !== oldImage) {
        let imageName = oldImage.split("/");
        let imagePath =
          path.join(__dirname, "../public/images/blog/") +
          imageName[imageName.length - 1];
          if(fs.existsSync(imagePath)){
        fs.unlink(imagePath, (err) => {
          if (err) {
            // console.error(err);
            return;
          } else {
          }
        });
      }
      }
      response.success = true;
      response.message = "Blog Updated Successfully";
      return res.status(201).json(response);
      // return next();
    })
    .catch((err) => {
      response.errMessage = err.message;
      response.message = "Failed to Update Blog";
      res.status(400).json(response);
    });
};

module.exports.getAllBlogs = async (req, res) => {
  let { searchField } = req.query;
  let page = parseInt(req.query.page) || 1;
  let limit = parseInt(req.query.limit) || 8;
  if (!searchField) searchField = "";
  const startIndex = (page - 1) * limit;
  let response = {
    success: false,
    data: { searchData: "", totalPage: "" },
    message: "",
    errMessage: "",
  };

  let promises = [];
  const regex = new RegExp(searchField, 'i'); 

  promises.push(
    Blog.find({
      title: regex,
    })
      .populate({
        path: "comments.author",
        select: "name profile role roleModel",
        populate: {
          path: "role",
          select: "slug socialProfile",
        },
      })
      .populate({
        path: "createdBy",
        // select: "name profile role",
        populate: {
          path: "role",
          select: "slug socialProfile",
        },
      })
      .limit(limit)
      .skip(startIndex)
      .sort({ createdAt: -1 })
  );

  promises.push(
    Blog.countDocuments({
      title: regex,
    })
  );

  Promise.all(promises)
    .then(([searchData, totalPage]) => {
      if (!(searchData == "")) {
        response.success = true;
        response.data.totalPage = Math.ceil(totalPage / limit);
        response.data.searchData = searchData;
        return res.status(200).json(response);
      } else {
        response.message = "No results found";
        response.success = true;
        return res.status(400).json(response);
      }
    })
    .catch((err) => {
      response.message = undefined;
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};

module.exports.getMyBlog = async (req, res) => {
  let { searchField } = req.query;
  const userId = req.user.userId;

  let page = parseInt(req.query.page) || 1;
  let limit = parseInt(req.query.limit) || 8;
  if (!searchField) searchField = "";
  const startIndex = (page - 1) * limit;
  let response = {
    success: false,
    data: { searchData: "", totalPage: "" },
    message: "",
    errMessage: "",
  };
  const regex = new RegExp(searchField, 'i'); 

  let promises = [];

  promises.push(
    Blog.find({
      title: regex,
      createdBy: userId,
    })
      .populate({ path: "createdBy", select: "name profile roleModel" })
      .limit(limit)
      .skip(startIndex)
      .sort({ createdAt: -1 })
  );

  promises.push(
    Blog.countDocuments({
      title: regex,
      createdBy: userId,
    })
  );

  Promise.all(promises)
    .then(([searchData, totalPage]) => {
      if (!(searchData == "")) {
        response.success = true;
        response.data.totalPage = Math.ceil(totalPage / limit);
        response.data.searchData = searchData;
        return res.status(200).json(response);
      } else {
        response.message = "Blog not found";
        response.success = true;
        return res.status(400).json(response);
      }
    })
    .catch((err) => {
      response.message = undefined;
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};

module.exports.deleteBlog = async (req, res) => {
  const { slug } = req.params;
  const userId = req.user.userId;
  let imageName;
  let response = { success: false, message: "", errMessage: "" };
  await Blog.findOneAndDelete({ slug, createdBy: userId })
    .then((results) => {
      if (results) {
        response.success = true;
        response.message = "Blog deleted successfully";
        imageName = results.image.split("/");
        let imagePath =
          path.join(__dirname, "../public/images/blog/") +
          imageName[imageName.length - 1];
          if(fs.existsSync(imagePath)){
        fs.unlink(imagePath, (err) => {
          if (err) {
            // console.log(err);
            return;
          } else {
          }
        });
      }
        res.status(200).json(response);
      } else {
        response.message = "Blog not found, please try again";
        return res.status(400).json(response);
      }
    })
    .catch((err) => {
      response.message = "Blog not deleted";
      response.errMessage = err.message;
      return res.status(400).json(response);
    });
};

module.exports.comment = async (req, res) => {
  const userId = req.user.userId;
  const { slug } = req.params;
  let response = { success: false, message: "", errMessage: "" };

  const comment = {
    message: req.body.message,
    author: userId,
  };
  await Blog.findOneAndUpdate(
    { slug: slug },
    { $push: { comments: comment } },
    { new: true }
  )
    .then((result) => {
      if (result) {
        response.success = true;
        response.message = "Success Message";
        res.status(200).json(response);
      }
    })
    .catch((err) => {
      response.message = "Personal Error Message";
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};

module.exports.deletecomment = async (req, res) => {
  let response = {
    success: false,
    message: "",
  };
  const { slug } = req.params;
  const id = req.body.id;

  await Blog.findOneAndUpdate(
    { slug: slug },
    { $pull: { comments: { _id: id } } }
  )
    .then((result) => {
      response.success = true;
      response.message = "Comment deleted successfully";
      return res.status(200).json(response);
    })
    .catch((error) => {
      response.message = "Please try again , failed to delete comment";
      response.errMessage = error.message;
      return res.status(400).json(response);
    });
};

module.exports.likeBlog = async (req, res) => {
  let { slug } = req.params;
  const userId = req.user.userId;
  const isLike = req.body.isLike;
  let response = { success: false, message: "", errMessage: "" };

  if (!isLike) {
    Blog.findOneAndUpdate({ slug: slug }, { $addToSet: { likes: userId } })
      .then((result) => {
        if (result) {
          response.success = true;
          response.message = "Blog liked";
          res.status(200).json(response);
        }
      })
      .catch((err) => {
        response.message = "Personal Error Message";
        response.errMessage = err.message;
        res.status(400).json(response);
      });
  } else {
    Blog.findOneAndUpdate({ slug: slug }, { $pull: { likes: userId } })
      .then((result) => {
        if (result) {
          response.success = true;
          response.message = "Blog unliked";
          res.status(200).json(response);
        }
      })
      .catch((err) => {
        response.message = "Personal Error Message";
        response.errMessage = err.message;
        res.status(400).json(response);
      });
  }
};

module.exports.singleBlog = async (req, res) => {
  const { slug } = req.params;
  let response = { success: false, data: {}, message: "", errMessage: "" };
  try {
    let blog = await Blog.findOne({ slug })
      .populate({
        path: "comments.author",
        select: "name profile roleModel",
      })
      .populate({
        path: "createdBy",
        select: "roleModel",
      });
    if (blog) {
      blog = await blog.populate({
        path: "comments.author createdBy",
        populate: {
          path: "role",
          select: "slug socialProfile",
        },
      });
      response.success = true;
      response.data = blog;
      return res.status(200).json(response);
    } else {
      response.message = "Blog not found";
      res.status(400).json(response);
    }
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};
