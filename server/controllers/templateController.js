// import MODEL

// CREATE API FORMAT
module.exports.create = async (req, res) => {
  // Destructure Data
  // const {name,title,body,content} = req.body

  // {
  // Validate Data

  // }

  //   Make Object To be saved in DB
  let model = new Model({
    name,
    title,
    body,
    content,
  });

  //   Saving Data
  await model
    .save()
    .then((result) => {
      let response = { success: false, message: "" };
      if (result) {
        response.success = true;
        response.message = "Success Messsage";
        // Use status code 201 for data created
        res.status(201).json(response);
      }
    })
    .catch((err) => {
      let response = { success: false, message: "", errMessage: "" };
      response.errMessage = err.message;
      response.message = "Personal Error Message";
      // Use status code 400 for error
      res.status(400).json(response);
    });
};

// UPDATE API FORMAT
module.exports.update = async (req, res) => {
  // Destructure Data
  // const {name,title,body,content} = req.body

  // {
  // Validate Data

  // }

  filter = {
    id,
  };

  updatedObj = {
    name,
    title,
    body,
    content,
  };

  //   Saving Data
  await Model.findOneAndUpdate(filter, updatedObj, { new: true })
    .then((result) => {
      let response = { success: false, message: "" };
      if (result) {
        response.success = true;
        response.message = "Success Messsage";
        // Use status code 201 for data created
        res.status(201).json(response);
      }
    })
    .catch((err) => {
      let response = { success: false, message: "", errMessage: "" };
      response.errMessage = err.message;
      response.message = "Personal Error Message";
      // Use status code 400 for error
      res.status(400).json(response);
    });
};

// GET API FORMAT
module.exports.get = async (req, res) => {
  // destructure params

  filter = {
    id: id,
    name: name,
  };

  await Model.find(filter)
    // populate only the fields which are required, use select,
    .populate("Name", "name")
    // always sort newest first or else whatevers required
    .sort({ createdAt: -1 })
    .then((result) => {
      let response = { success: false, message: "", errMessage: "", data: "" };
      if (result) {
        response.success = true;
        response.message = "Success Messsage";
        response.data = result;
        res.status(200).json(response);
      }
    })
    .catch((err) => {
      let response = { success: false, message: "", errMessage: "" };
      response.message = "Personal Error Message";
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};

module.exports.delete = async (req, res) => {
  // destructure params

  filter = {
    id: id,
    name: name,
  };
  await Model.findOneAndDelete(filter)
    .then((result) => {
      let response = { success: false, message: "" };
      if (result) {
        response.success = true;
        response.message = "Success Messsage";
        res.status(200).json(response);
      }
    })
    .catch((err) => {
      let response = { success: false, message: "", errMessage: "" };
      response.message = "Personal Error Message";
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};
