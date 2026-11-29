const express = require("express");
const router = express.Router();
const { uploadFieldsOnly } = require("../middlewares/leaderboard");

const {
  create,
  getAllPermissions,
  getPermissionById,
  approvePermission,
  rejectPermission,
  getAvailableResources,
  getMyApprovedPermissions,
  getMyRejectedPermissions,
  getFacultyApprovedPermissions,
  getFacultyRejectedPermissions,
  updatePermission,
  getCalendarPermissions,
} = require("../controllers/permission");

const { isAuth, checkRole } = require("../middlewares/jwtToken");

router.get("/resources", isAuth, getAvailableResources);

router.post(
  "/request",
  isAuth,
  checkRole(["Team"]),
  uploadFieldsOnly.none(),
  create,
);

// router.put(
//   "/:id/update",
//   isAuth,
//   checkRole(["Team"]),
//   uploadFieldsOnly.none(),
//   updatePermission,
// );
router.get("/my/approved", isAuth, getMyApprovedPermissions);
router.get("/my/rejected", isAuth, getMyRejectedPermissions);
router.get("/calendar", isAuth, getCalendarPermissions);
router.get("/all", isAuth, getAllPermissions);
router.get("/:id", isAuth, getPermissionById);

// FACULTY
router.get("/faculty/approved", isAuth, getFacultyApprovedPermissions);
router.get("/faculty/rejected", isAuth, getFacultyRejectedPermissions);
router.patch("/:id/approve", isAuth, approvePermission);
router.patch("/:id/reject", isAuth, rejectPermission);

module.exports = router;
