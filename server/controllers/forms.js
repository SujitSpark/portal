
const Forms = require("../models/Forms")
const Responses = require("../models/Responses")
const Announcement=require("../models/Announcements")
const { nanoid } = require("nanoid");
const slugify = require("slugify");
const fs = require('fs')
let path = require("path")
const mongoose = require("mongoose")



module.exports.createForm = async (req, res) => {

    let response = { success: false, message: "" };
    try {
        //retrieving userId 
        const id=new mongoose.Types.ObjectId();
        const userId = req.user.userId
        
        let {
            title,
            description,
            fields
        } = req.body
        if (typeof fields === 'string') {
            fields = JSON.parse(fields);  // Convert string to array of objects
        }
        //validate the fields while creating form
        if (!title || typeof title !== "string") {
            response.message = "Please Provide the Title for Form and it Must be String"
            if(req.file){ fs.unlinkSync(req.file.path)}
            return res.status(400).json(response)
        } else if (!description || typeof description !== "string" ) {
            response.message = "Please Provide the Description for Form and it Must be String with more lines"
            if(req.file){ fs.unlinkSync(req.file.path)}
            return res.status(400).json(response)
        } else if (!Array.isArray(fields) || fields.length === 0) {
            response.message = "Fields must be a non-empty Array"
            if(req.file){ fs.unlinkSync(req.file.path)}
            return res.status(400).json(response)
        } else if (!req.file) {
            response.message = "Please upload the image";
            return res.status(400).json(response);
        }
      
       
        
        for (const field of fields) {
            let { type, label, options } = field

            if (!label || typeof label !== "string") {
                response.message = "Please Provide the label and it must be String"
                if(req.file){ fs.unlinkSync(req.file.path)}
                return res.status(400).json(response)
            } else if (!type || typeof type !== "string") {
                response.message = "Please Select the Field Type"
                if(req.file){ fs.unlinkSync(req.file.path)}
                return res.status(400).json(response)
            } else if (["checkbox", "dropdown", "radio"].includes(type)) {
                if (!Array.isArray(options) || options.length == 0 || !options.every(option => typeof option === "string" && option!='')) {
                    if(req.file){ fs.unlinkSync(req.file.path)}
                    response.message = "Field Type Selected must have options and it must be String"
                    return res.status(400).json(response)
                }
            } else if (!["checkbox", "dropdown", "radio"].includes(type)) { 
               if(options.length > 1){
                if(req.file){ fs.unlinkSync(req.file.path)}
                response.message = "Field type Selected cannot have options"
                return res.status(400).json(response)
               }}
        };
      
        //image url
        let image;
        if (req.file.originalname != "") {
            if (process.env.NODE_ENV == "prod")
                image = process.env.APP_URL + "/images/form/" + req.file.filename;
            if (process.env.NODE_ENV == "test")
                image = process.env.APP_TEST_URL + "/images/form/" + req.file.filename;
            if (process.env.NODE_ENV == "dev")
                image = process.env.APP_DEV_URL + "/images/form/" + req.file.filename;
        }
       
        //create new Form
        let form = new Forms({
            _id:id,
            createdBy: userId,
            image,
            title,
            description,
            fields,
            isActive:true
        });
        //save
        await form
            .save()
            .then((result) => {
                if (result) {
                    response.success = true;
                    response.message = "Form Created Successfully";
                    return res.status(201).json(response);
                }})
            .catch((err) => {
                if(req.file){ fs.unlinkSync(req.file.path)}
                response.errMessage = err.message
                response.message = "Failed to create Form , please try again";
                return res.status(400).json(response);
            })
            
            if(form.isActive)
              {
              let  value= "ALL"
              let link;
              if (process.env.NODE_ENV == "prod")
                link = process.env.APP_URL + "/userform/" + id;
              if (process.env.NODE_ENV == "test")
                link = process.env.APP_TEST_URL + "/userform/" + id;
              if (process.env.NODE_ENV == "dev")
                link = process.env.APP_DEV_URL + "/userform/" + id;
      
               let randomString = nanoid(5);
      
               let announcement = new Announcement({
                  createdBy: userId,
                  title,
                  body:description,
                  branch:value,
                  year:value,
                  link,
                  slug: randomString + "-" + slugify(title, { lower: true }),
                  isInternship:false,
                });
      
                await announcement.save()
              }
    } catch (err) {
        if(req.file){ fs.unlinkSync(req.file.path)}
    //logging the error for debbuging
       console.log(err)
       response.message="Error Occured, Please Try Again"
        return res.status(400).json(response)
    }
}


module.exports.updateForm=async(req,res)=>{
    let response = { success: false, message: "" };
    try{

    //retrieving userId and formId
    const userId = req.user.userId;
    const { id }=req.params
 
    let {
        title,
        description,
        fields,
        isActive
    } = req.body

    const form=await Forms.findOne({_id:id, createdBy:userId})
   const oldImage=form.image
   

    if (typeof fields === 'string') {
        fields = JSON.parse(fields);  // Convert string to array of objects
    }

    //validation while updating form
    if (!title || typeof title !== "string") {
        response.message = "Please Provide the Title for Form and it Must be String"
         if(req.file){ fs.unlinkSync(req.file.path)}
        return res.status(400).json(response)
    } else if (!description || typeof description !== "string") {
        response.message = "Please Provide the Description for Form and it Must be String"
         if(req.file){ fs.unlinkSync(req.file.path)}
        return res.status(400).json(response)
    } else if (!Array.isArray(fields) || fields.length === 0) {
        response.message = "Fields must be a non-empty Array"
         if(req.file){ fs.unlinkSync(req.file.path)}
    } 

  
    
    for (const field of fields) {
        let { type, label, options } = field

        if (!label || typeof label !== "string") {
            response.message = "Please Provide the label and it must be String"
             if(req.file){ fs.unlinkSync(req.file.path)}
            return res.status(400).json(response)
        } else if (!type || typeof type !== "string") {
            response.message = "Please Select the Field Type"
             if(req.file){ fs.unlinkSync(req.file.path)}
            return res.status(400).json(response)
        } else if (["checkbox", "dropdown", "radio"].includes(type)) {
            if (!Array.isArray(options) || options.length === 0 || !options.every(option => typeof option === "string" && option!='')) {
                response.message = "Field Type Selected must have options and it must be String"
                 if(req.file){ fs.unlinkSync(req.file.path)}
                return res.status(400).json(response)
            }
        } else if (!["checkbox", "dropdown", "radio"].includes(type)) { 
            if(options.length > 1){
             if(req.file){ fs.unlinkSync(req.file.path)}
             response.message = "Field type Selected cannot have options"
             return res.status(400).json(response)
            }}
    };

    //handling image url
  if (req.file) {
    if (process.env.NODE_ENV == "prod")
      image = process.env.APP_URL + "/images/form/" + req.file.filename;
    if (process.env.NODE_ENV == "test")
      image = process.env.APP_TEST_URL + "/images/form/" + req.file.filename;
    if (process.env.NODE_ENV == "dev")
      image = process.env.APP_DEV_URL + "/images/form/" + req.file.filename;
  } else {
    image= oldImage;
  }

  let updatedForm={
    image,
    title,
    description,
    fields,
    isActive
  }


//update form
  await Forms.findOneAndUpdate({_id:id, createdBy: userId }, updatedForm, {
      new: true,
    }) 
    .then(() => {
              if (image != oldImage) {
                let imageName = oldImage.split("/").pop();
                let imagepath =
                  path.join(__dirname, "../public/images/form/") +
                  imageName;
                fs.unlink(imagepath, (err) => {
                  if (err) {
                    if(req.file){ fs.unlinkSync(req.file.path)}
                    response.errMessage = err.message;
                    response.message = "Failed to update event , please try again";
                    return res.status(400).json(response)
                  }
                });
              }
          response.success = true;
          response.message = "Form updated Successfully";
          return res.status(201).json(response);
        })
        .catch((err) => {
          if(req.file){ fs.unlinkSync(req.file.path)}
          response.errMessage = err.message;
          response.message = "Failed to update Form , please try again";
          return res.status(400).json(response);
        });
    }catch(err)
    {if(req.file){ fs.unlinkSync(req.file.path)}
        //logging the error for debugging
        console.log(err)
        response.message="Error Occured, Please Try Again"
         return res.status(400).json(response)

    }
}


// Delete Form
module.exports.deleteForm = async (req, res) => {
    const { id } = req.params;
    const userId=req.user.userId;
    let response = { success: false, message: "", errMessage: "" };
  
    try {
      const form = await Forms.findOne({_id:id, createdBy:userId});
      if (!form) {
        response.message = "Form not found";
        return res.status(404).json(response);
      }
      await Forms.findByIdAndDelete(id);
      response.success = true;
      response.message = "Form deleted successfully";
      return res.status(200).json(response);
    } catch (err) {
      response.errMessage = err.message;
      response.message = "An error occurred while deleting the form";
      return res.status(400).json(response);
    }
  };
  
module.exports.getFilledForm = async (req, res) => {
    let response = { success: false, message: "", data: [], errMessage: "" };
    const userId = req.user.userId;
    console.log("User ID:", userId);

    try {
        const allResponses = await Response.find({ submitedBy: userId })
            .populate("formId");

        if (allResponses.length === 0) {
            response.message = "No forms found for this user";
            return res.status(404).json(response);
        }

        const allForms = allResponses.map(response => response.formId);

        response.success = true;
        response.message = "Forms retrieved successfully";
        response.data = allForms;
        return res.status(200).json(response);
    } catch (err) {
        response.errMessage = err.message;
        response.message = "Failed to retrieve forms";
        return res.status(500).json(response);
    }
};


module.exports.getFormDetails = async (req, res) => {
    const { id } = req.params;
    let response = { success: false, message: "", errMessage: "" };

    try {
        let formDetails = await Forms.findById(id);
        if (!formDetails) {
            response.message = "Form not found";
            return res.status(404).json(response);
        }

        let responses = await Response.find({ formId: id })
            .populate('submittedBy', 'name email')
            .populate('formId');

        response.success = true;
        response.message = "Form retrieved successfully along with responses";
        response.data = {
            form: formDetails,
            responses: responses
        };

        return res.status(200).json(response);
    } catch (err) {
        response.errMessage = err.message;
        response.message = "An error occurred while fetching the form";
        return res.status(400).json(response);
    }
};
module.exports.handleFillForm = async (req, res) => {
    const { id } = req.params; 
    const submittedBy = req.user.userId;
    const { responses } = req.body;

    let response = { success: false, message: "", errMessage: "" };

    try {
        const formDetails = await Forms.findById(id);
        const existingResponse = await Responses.findOne({ submittedBy:submittedBy, formId: id });

  if (existingResponse) {
    return res.status(400).json({
      success: false,
      message: "You have already submitted this form."
    });
  }

        if (!formDetails) {
            response.message = "Form not found";
            return res.status(404).json(response);
        }

        if (!submittedBy || !responses || !Array.isArray(responses)) {
            return res.status(400).json({
                success: false,
                message: "submittedBy and responses are required. Ensure responses is an array."
            });
        }

        const fields = formDetails.fields;
        const responseMap = new Map();
        fields.forEach((field, index) => {
            const questionId = field._id.toString();
            let answer;
            if(formDetails.fields[index].isRequired){
               answer = responses[index].value; 
            if (!answer) {
                throw new Error(`Answer for question ID ${questionId} is missing.`); // Correct string interpolation
            }
          }if(formDetails.fields[index].isRequired===false){
            responseMap.set(questionId, ["N/A"])
          }
          else{
            responseMap.set(questionId, answer);}
        });

        const newResponse = new Responses({
            formId: id,
            submittedBy,
            response: responseMap
        });

        await newResponse.save();

        response.success = true;
        response.message = "Form submitted successfully!.";
        return res.status(201).json(response);
    } catch (err) {
        console.error("Error in handleFillForm:", err);
        response.errMessage = err.message;
        response.message = "Error saving the form response.";
        return res.status(500).json(response);
    }
};

// Get Responses for Form
module.exports.getResponsesForForm = async (req, res) => {
  try {
    
    const { id } = req.params;
    const responses = await Responses.find({ formId:id })
    .populate({
      path:"formId",
      select:"createdBy fields"
    })
    .populate({
      path:"submittedBy",
      select: "name email role roleModel",
      populate: {
        path: "role",
        select:"prn year",
        model:"Student"
      }
  })

      console.log(responses)
    return res.status(200).json({
      success: true,
      message: `Responses fetched successfully for form ${id}`,
      data: responses,
    });
  } catch (error) {
    console.error("Error fetching responses for form:", error)
    return res.status(400).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports.getResponse = async (req, res) => {
  try {
    const { id } = req.params;
    const userId=req.user.userId;
    const responses = await Responses.findOne({ formId:id ,submittedBy:userId})
    if(responses){
    return res.status(200).json({
      success: true,
      message: `Response fetched successfully`,
      data: responses,
    })}else {
      return res.json({
        success: false,
        message: "No response found",
        data:null
      });
    }
  } catch (error) {
    console.error("Error fetching responses for form:", error)
    return res.status(400).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Get All Forms
module.exports.getAllForms = async (req, res) => {
 
  let response = { success: false, message: "", data: [], errMessage: "" };

  try {
    const userId = req.user.userId
    const allForms = await Forms.find({createdBy:userId});
    response.success = true;
    response.message = "All forms retrieved successfully";
    response.data = allForms;
    return res.status(200).json(response);
  } catch (err) {
    response.errMessage = err.message;
    response.message = "Failed to retrieve all forms";
    return res.status(400).json(response);
  }
};


module.exports.getForm = async (req, res) => {
  const { id } = req.params;
  let response = { success: false, message: "", data: {}, errMessage: "" };

  try {
    const form = await Forms.findOne({_id:id});
    if (!form) {
      response.message = "Form not found";
      return res.status(404).json(response);
    }
    response.success = true;
    response.message = "Form retrieved successfully";
    response.data = form;
    return res.status(200).json(response);
  } catch (err) {
    response.errMessage = err.message;
    response.message = "Failed to retrieve form";
    return res.status(400).json(response);
  }
};

module.exports.getActiveForms = async (req, res) => {
 
  let response = { success: false, message: "", data: [], errMessage: "" };

  try {
    const activeForms = await Forms.find({isActive:true});
    if (activeForms.length === 0) {
      response.message = "No forms found";
      return res.status(404).json(response);
    }
    response.success = true;
    response.message = "All forms retrieved successfully";
    response.data = activeForms;
    return res.status(200).json(response);
  } catch (err) {
    response.errMessage = err.message;
    response.message = "Failed to retrieve all forms";
    return res.status(400).json(response);
  }
};

module.exports.deleteResponse = async (req, res) => {
  const { id } = req.params;
  let response = { success: false, message: "", errMessage: "" };

  try {
    const userResponse = await Responses.findOne({_id:id});
    if (!userResponse) {
      response.message = "Response not found";
      return res.status(404).json(response);
    }
    await Responses.findByIdAndDelete(id);
    response.success = true;
    response.message = "Response deleted successfully";
    return res.status(200).json(response);
  } catch (err) {
    response.errMessage = err.message;
    response.message = "An error occurred while deleting the form";
    return res.status(400).json(response);
  }
};


module.exports.deleteResponses = async (req, res) => {
  const { id } = req.params;
  let response = { success: false, message: "", errMessage: "" };

  try {
    const userResponse = await Responses.find({formId:id});
    if (userResponse.length==0) {
      response.message = "No responses found for this form";
      return res.status(404).json(response);
    }
    await Responses.deleteMany({formId:id});
    response.success = true;
    response.message = "Responses deleted successfully";
    return res.status(200).json(response);
  } catch (err) {
    response.errMessage = err.message;
    response.message = "An error occurred while deleting the form";
    return res.status(400).json(response);
  }
};