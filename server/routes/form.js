const express=require('express')
const router =express.Router()
const path=require('path')
const security=require('../middlewares/jwtToken')
const Controller=require('../controllers/forms')
const { upload, setDestination } = require("../middlewares/image");
const validate = require("../middlewares/validation");
const absolutePath = path.join(__dirname, "../public/images/form/")

router.post('/',
    security.isAuth,
    security.checkRole(["Team"]),
    setDestination(absolutePath),
    upload.single("image"),
    (req,res,next)=>{
      if(!req.file)
      {
        return res.status(400).json('No file Uploded')
      }
      next()
    },
    validate,
    Controller.createForm
);
router.put(
  "/:id",
  security.isAuth,
  security.checkRole(["Team"]),
  setDestination(absolutePath),
  upload.single("image"),
  validate,
  Controller.updateForm
);

//delete forms
router.delete(
  "/:id",
  security.isAuth,
  security.checkRole(["Team"]), 
  Controller.deleteForm
);

router.get(
  "/user/my",
  security.isAuth,
  security.checkRole(["Student"]),
  Controller.getFilledForm
)

router.get(
  "/user/my/:id",
  security.isAuth,
  security.checkRole(["Student"]),
  Controller.getFormDetails
)

router.post(
  "/user/:id",
  security.isAuth,
  security.checkRole(["Student","Team"]),
  Controller.handleFillForm
)

router.get(
  "/active",
  security.isAuth,
  security.checkRole(["Student","Team"]),
  Controller.getActiveForms
);
//get Responses
router.get(
    "/responses/:id",
    security.isAuth,
    security.checkRole(["Team"]),
    Controller.getResponsesForForm
);
router.get(
  "/userResponse/:id",
  security.isAuth,
  security.checkRole(["Student","Team"]),
  Controller.getResponse
);

router.delete(
  "/response/:id",
  security.isAuth,
  security.checkRole(["Team"]),
  Controller.deleteResponse
);

router.delete(
  "/delete/all/:id",
  security.isAuth,
  security.checkRole(["Team"]),
  Controller.deleteResponses
);

router.get(
    "/my",
    security.isAuth,
    security.checkRole(["Team"]), 
    Controller.getAllForms
); 

//get form
router.get(
    "/my/:id",
    security.isAuth,
    security.checkRole(["Student","Team"]), 
    Controller.getForm
);


module.exports=router