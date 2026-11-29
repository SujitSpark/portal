const express = require("express");
const router = express.Router();
const academicCalendar = require("../controllers/AcademicCalendar");

router.post(
    "/createEventDate",
    academicCalendar.createEventDate,
);

router.post(
    "/",
    academicCalendar.createDate,
);

router.get(
    "/getOne",
    academicCalendar.getSingleDate,
);

router.get(
    "/getMonth",
    academicCalendar.getMonth,
);
module.exports = router;