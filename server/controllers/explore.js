const mongoose = require("mongoose");
const User = require("../models/User");

module.exports.getExplore = async (req, res) => {
  let response = {
    success: false,
    message: "",
    errMessage: "",
    data: { students: "", teams: "" },
  };

  try {
    let student = await User.aggregate([
      {
        $match: {
          $and: [
            { roleModel: "Student" },
            { _id: { $ne: mongoose.Types.ObjectId(req.user.userId) } },
          ],
        },
      },
      { $project: { name: 1, role: 1, profile: 1, email: 1 } },
      { $sample: { size: 12 } },
    ]);

    student = await User.populate(student, {
      path: "role",
      model: "Student",
      select: "currentPosition socialProfile slug",
    });

    let team = await User.aggregate([
      { $match: { roleModel: "Team" } },
      { $project: { name: 1, role: 1, profile: 1, email: 1 } },
      { $sample: { size: 4 } },
    ]);

    team = await User.populate(team, {
      path: "role",
      model: "Team",
      select: "teamMember body slug backcover socialProfile",
    });

    let alumni = await User.aggregate([{
      $match: {
        $and: [{ roleModel: "Alumni" }, { _id: { $ne: mongoose.Types.ObjectId(req.user.userId) } }],
      },
    },
    { $project: { name: 1, role: 1, profile: 1, email: 1 } },
    { $sample: { size: 6 } },
    ]);

    alumni = await User.populate(alumni, {
      path: "role",
      model: "Alumni",
      select: "socialProfile slug",
    });

    response.data.students = student;
    response.data.teams = team;
    response.data.alumnis = alumni;
    response.success = true;
    response.message = "Success";
    response.errMessage = undefined;
    return res.status(200).json(response);
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.data = undefined;
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};

module.exports.searchExplore = async (req, res) => {
  let { searchField } = req.query;
  let response = {
    success: false,
    message: "",
    errMessage: "",
    data: { students: "", alumnis: "" },
  }; 
  if (!searchField) searchField = "";

  try {
    const regex = new RegExp(searchField, 'i'); 

    let student = await User.find({
      $and: [
        { roleModel: "Student" },
        { name: regex },
      ],
    })
      .populate({
        path: "role",
        model: "Student",
        select: "currentPosition socialProfile slug",
      })
      .select("name email profile");
    let alumnis = await User.find({
      $and: [
        { roleModel: "Alumni" },
        { name: regex },
      ],
    })
      .populate({
        path: "role",
        model: "Alumni",
        select: "socialProfile slug",
      })
      .select("name email profile");
    if (!(student == "") || !(alumnis == "")) {
      response.success = true;
      response.message = "Search Completed!";
      response.errMessage = undefined;
      response.data.students = student;
      response.data.alumnis = alumnis;
      res.status(200).json(response);
    } else {
      return res.status(200).json("No results found");
    }
  } catch (err) {
    response.message = "Something went wrong. Please try again.";
    response.data = undefined;
    response.errMessage = err.message;
    res.status(400).json(response);
  }
};
