const Permission = require("../models/Permission");
const User = require("../models/User");
const Team = require("../models/Team");
const {
  approvalStages,
  getNextStage,
  getFirstStage,
  facultyEmails,
} = require("../constant");

// Create permission request
module.exports.create = async (req, res) => {
  const {
    resourceType,
    venue,
    eventName,
    purpose,
    dateRequestedFor,
    startTime,
    endTime,
  } = req.body;

  try {
    // 🔥 Get logged-in user
    const userId = req.user._id || req.user.userId;
    const user = await User.findById(userId);

    if (!user || user.roleModel !== "Team") {
      return res.status(403).json({
        success: false,
        message: "Only team members can create permission requests",
      });
    }

    // 🔥 TEAM INFO COMES FROM USER ITSELF
    const teamName = user.name; // ✅ "Sports Team"
    const teamId = user.role; // Team ObjectId
    const team = await Team.findById(teamId);

    if (!team) {
      return res.status(400).json({
        success: false,
        message: "Team record not found",
      });
    }

    const teamSlug = team.slug;

    // Get first stage
    const firstStage = getFirstStage(resourceType);
    // 🔒 MAX 6 PERMISSIONS CHECK
    const existingCount = await Permission.countDocuments({
      requestedBy: user._id,
    });
    if (existingCount >= 6) {
      return res.status(403).json({
        success: false,
        message: "Maximum 6 permission requests allowed per team",
      });
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const requestedDate = new Date(dateRequestedFor);
    requestedDate.setHours(0, 0, 0, 0);

    // ❌ Past date check
    if (requestedDate < today) {
      return res.status(400).json({
        success: false,
        message: "Permission date cannot be in the past",
      });
    }

    // ⏳ Max allowed date (2 months from today)
    const maxAllowedDate = new Date();
    maxAllowedDate.setMonth(maxAllowedDate.getMonth() + 2);
    maxAllowedDate.setHours(23, 59, 59, 999);

    // ❌ Beyond 2 months
    if (requestedDate > maxAllowedDate) {
      return res.status(400).json({
        success: false,
        message: "Permission can only be requested within the next 2 months",
      });
    }
    // ✅ CREATE PERMISSION
    let model = new Permission({
      requestedBy: user._id,
      teamSlug: teamSlug,
      teamName: teamName, // 🔥 FROM USER.NAME
      resourceType,
      venue: venue || '',
      eventName,
      purpose,
      dateRequestedFor,
      startTime,
      endTime,
      currentStage: firstStage,
    });

    await model.save();

    res.status(201).json({
      success: true,
      message: "Permission request submitted successfully",
      data: {
        id: model._id,
        teamName: teamName,
        teamSlug: teamSlug,
        startingStage: firstStage,
      },
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: "Failed to submit permission request",
      errMessage: err.message,
    });
  }
};

// Update permission (ONLY before Stage-1, only by team, before any approval)
// module.exports.updatePermission = async (req, res) => {
//   const { id } = req.params;
//   const {
//     teamName,
//     resourceType,
//     eventName,
//     purpose,
//     dateRequestedFor,
//     startTime,
//     endTime,
//   } = req.body;

//   try {
//     // 🔥 FETCH PERMISSION
//     const permission = await Permission.findById(id);
//     if (!permission) {
//       return res.status(404).json({
//         success: false,
//         message: "Permission request not found",
//       });
//     }

//     // 🔥 FETCH USER
//     const user = await User.findById(req.user.userId);
//     if (!user) {
//       return res.status(401).json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     // 🔒 ONLY TEAM CAN UPDATE
//     if (user.roleModel !== "Team") {
//       return res.status(403).json({
//         success: false,
//         message: "Only team members can update permission requests",
//       });
//     }

//     // 🔒 ONLY OWNER TEAM CAN UPDATE
//     if (permission.requestedBy.toString() !== user._id.toString()) {
//       return res.status(403).json({
//         success: false,
//         message: "You are not allowed to update this permission request",
//       });
//     }

//     // 🔒 IF ALREADY APPROVED OR REJECTED → NO UPDATE EVER
//     if (
//       permission.currentStatus === "approved" ||
//       permission.currentStatus === "rejected"
//     ) {
//       return res.status(403).json({
//         success: false,
//         message: "Approved or rejected permissions cannot be modified",
//       });
//     }

//     // 🔒 ONLY BEFORE FIRST STAGE
//     const firstStage = getFirstStage(permission.resourceType);

//     if (permission.currentStage !== firstStage) {
//       return res.status(403).json({
//         success: false,
//         message:
//           "Permission cannot be updated after it has entered approval process",
//       });
//     }

//     // ✅ UPDATE FIELDS
//     permission.teamName = teamName || permission.teamName;
//     permission.resourceType = resourceType || permission.resourceType;
//     permission.eventName = eventName || permission.eventName;
//     permission.purpose = purpose || permission.purpose;
//     permission.dateRequestedFor =
//       dateRequestedFor || permission.dateRequestedFor;
//     permission.startTime = startTime || permission.startTime;
//     permission.endTime = endTime || permission.endTime;

//     await permission.save();

//     return res.status(200).json({
//       success: true,
//       message: "Permission request updated successfully",
//       data: permission,
//     });
//   } catch (err) {
//     return res.status(400).json({
//       success: false,
//       message: "Failed to update permission request",
//       errMessage: err.message,
//     });
//   }
// };

// Get all permissions
module.exports.getAllPermissions = async (req, res) => {
  let filter = {};

  try {
    // 🔥 FETCH LOGGED-IN USER PROPERLY
    const user = await User.findById(req.user.userId).select("email roleModel");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    const userEmail = user.email.toLowerCase().trim();

    // Check if user is faculty by email
    const facultyRole = Object.keys(facultyEmails).find(
      (role) => facultyEmails[role].toLowerCase() === userEmail,
    );

    // TEAM → only their own requests
    if (req.user.roleModel === "Team") {
      filter.requestedBy = req.user.userId;
    }

    // FACULTY → only their stage requests
    else if (facultyRole) {
      const facultyStage =
        facultyRole === "Faculty1"
          ? "stage1"
          : facultyRole === "Faculty2"
            ? "stage2"
            : facultyRole === "Faculty3"
              ? "stage3"
              : "stage4";

      filter.currentStage = facultyStage;
    }

    // 🔥 FETCH ALL RELEVANT REQUESTS (OLDEST FIRST)
    let permissions = await Permission.find(filter)
      .populate("requestedBy", "name email")
      .sort({ createdAt: 1 }); // oldest first

    // 🧠 IF USER IS FACULTY → HIDE CONFLICTING DUPLICATES (UNLESS REJECTED)
    if (facultyRole) {
      let visible = [];
      let lockedSlots = [];

      for (let p of permissions) {
        // ❌ SKIP REJECTED REQUESTS COMPLETELY (THEY SHOULD NOT BLOCK OTHERS)
        if (p.currentStatus === "rejected") {
          continue;
        }

        const conflict = lockedSlots.find(
          (slot) =>
            slot.resourceType === p.resourceType &&
            slot.dateRequestedFor.toISOString() ===
              p.dateRequestedFor.toISOString() &&
            slot.startTime < p.endTime &&
            slot.endTime > p.startTime,
        );

        // ✅ If no earlier ACTIVE request blocks this slot → show it
        if (!conflict) {
          visible.push(p);

          // 🔒 LOCK SLOT ONLY FOR ACTIVE REQUESTS
          lockedSlots.push({
            resourceType: p.resourceType,
            dateRequestedFor: p.dateRequestedFor,
            startTime: p.startTime,
            endTime: p.endTime,
          });
        }
        // else → hidden (waiting behind the first one)
      }

      return res.status(200).json({
        success: true,
        message: "Permission requests fetched successfully",
        data: visible,
      });
    }

    // TEAM SIDE → SHOW ALL THEIR REQUESTS
    return res.status(200).json({
      success: true,
      message: "Permission requests fetched successfully",
      data: permissions,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: "Failed to fetch permission requests",
      errMessage: err.message,
    });
  }
};

// Get permission by ID
module.exports.getPermissionById = async (req, res) => {
  const { id } = req.params;

  await Permission.findById(id)
    .populate("requestedBy", "name email")
    .populate("approvalHistory.doneBy", "name role")
    .then((result) => {
      let response = { success: false, message: "", data: "" };
      if (result) {
        response.success = true;
        response.message = "Permission details fetched successfully";
        response.data = result;
        res.status(200).json(response);
      }
    })
    .catch((err) => {
      let response = { success: false, message: "", errMessage: "" };
      response.message = "Failed to fetch permission details";
      response.errMessage = err.message;
      res.status(400).json(response);
    });
};
module.exports.getMyApprovedPermissions = async (req, res) => {
  try {
    const permissions = await Permission.find({
      requestedBy: req.user.userId,
      currentStatus: "approved",
    })
      .populate("requestedBy", "name email")
      .sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Approved permissions fetched successfully",
      data: permissions,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: "Failed to fetch approved permissions",
      errMessage: err.message,
    });
  }
};
module.exports.getMyRejectedPermissions = async (req, res) => {
  try {
    const permissions = await Permission.find({
      requestedBy: req.user.userId,
      currentStatus: "rejected",
    })
      .populate("requestedBy", "name email")
      .sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Rejected permissions fetched successfully",
      data: permissions,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: "Failed to fetch rejected permissions",
      errMessage: err.message,
    });
  }
};
module.exports.getFacultyApprovedPermissions = async (req, res) => {
  try {
    // 🔥 FETCH LOGGED-IN USER PROPERLY
    const user = await User.findById(req.user.userId).select("email");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    const userEmail = user.email.toLowerCase().trim();

    // 🔎 FIND FACULTY ROLE BY EMAIL
    const facultyRole = Object.keys(facultyEmails).find(
      (role) => facultyEmails[role].toLowerCase() === userEmail,
    );

    if (!facultyRole) {
      return res.status(403).json({
        success: false,
        message: "Only faculty can access approved permissions",
      });
    }

    // 🎯 MAP ROLE TO STAGE
    const facultyStage =
      facultyRole === "Faculty1"
        ? "stage1"
        : facultyRole === "Faculty2"
          ? "stage2"
          : facultyRole === "Faculty3"
            ? "stage3"
            : "stage4";

    // 🔥 FIND PERMISSIONS THIS FACULTY APPROVED AT THEIR STAGE
    const permissions = await Permission.find({
      approvalHistory: {
        $elemMatch: {
          stage: facultyStage,
          action: "approved",
          doneBy: req.user.userId,
        },
      },
    })
      .populate("requestedBy", "name email")
      .sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Faculty approved permissions fetched successfully",
      data: permissions,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: "Failed to fetch faculty approved permissions",
      errMessage: err.message,
    });
  }
};

module.exports.getFacultyRejectedPermissions = async (req, res) => {
  try {
    // 🔥 FETCH LOGGED-IN USER PROPERLY (NO JWT EMAIL TRUST)
    const user = await User.findById(req.user.userId).select("email");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    const userEmail = user.email.toLowerCase().trim();

    // 🔎 FIND FACULTY ROLE BY EMAIL
    const facultyRole = Object.keys(facultyEmails).find(
      (role) => facultyEmails[role].toLowerCase() === userEmail,
    );

    if (!facultyRole) {
      return res.status(403).json({
        success: false,
        message: "Only faculty can access rejected permissions",
      });
    }

    // 🎯 MAP ROLE TO STAGE
    const facultyStage =
      facultyRole === "Faculty1"
        ? "stage1"
        : facultyRole === "Faculty2"
          ? "stage2"
          : facultyRole === "Faculty3"
            ? "stage3"
            : "stage4";

    // 🔥 FIND PERMISSIONS THIS FACULTY REJECTED AT THEIR STAGE
    const permissions = await Permission.find({
      approvalHistory: {
        $elemMatch: {
          stage: facultyStage,
          action: "rejected",
          doneBy: req.user.userId,
        },
      },
    })
      .populate("requestedBy", "name email")
      .sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Faculty rejected permissions fetched successfully",
      data: permissions,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: "Failed to fetch faculty rejected permissions",
      errMessage: err.message,
    });
  }
};

// Approve permission
module.exports.approvePermission = async (req, res) => {
  const { id } = req.params;
  const { remark } = req.body;

  try {
    // 🔥 FETCH PERMISSION FIRST
    const permission = await Permission.findById(id);
    if (!permission) {
      return res.status(404).json({
        success: false,
        message: "Permission request not found",
      });
    }

    // 🔒 BLOCK IF ALREADY REJECTED
    if (permission.currentStatus === "rejected") {
      return res.status(403).json({
        success: false,
        message:
          "This permission request is already rejected and cannot be modified",
      });
    }

    // 🔥 FETCH LOGGED-IN USER
    const user = await User.findById(req.user.userId).select("email");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    const userEmail = user.email.toLowerCase().trim();
    console.log("Logged-in email:", userEmail);

    // ✅ FACULTY EMAIL CHECK
    const facultyRole = Object.keys(facultyEmails).find(
      (role) => facultyEmails[role].toLowerCase() === userEmail,
    );

    if (!facultyRole) {
      return res.status(403).json({
        success: false,
        message: "Only faculty can approve permissions",
      });
    }

    // ✅ STAGE CHECK
    const facultyStage =
      facultyRole === "Faculty1"
        ? "stage1"
        : facultyRole === "Faculty2"
          ? "stage2"
          : facultyRole === "Faculty3"
            ? "stage3"
            : "stage4";

    if (permission.currentStage !== facultyStage) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to approve at this stage",
      });
    }

    // 🚫 TIME + VENUE CONFLICT CHECK (DOUBLE BOOKING BLOCK)
    const conflict = await Permission.findOne({
      _id: { $ne: permission._id }, // not same request
      resourceType: permission.resourceType, // same venue
      dateRequestedFor: permission.dateRequestedFor, // same date
      currentStatus: "approved", // already approved
      $or: [
        {
          startTime: { $lt: permission.endTime },
          endTime: { $gt: permission.startTime },
        },
      ],
    });

    if (conflict) {
      return res.status(409).json({
        success: false,
        message:
          "This resource is already booked for the selected date and time. Approval not allowed.",
      });
    }

    // ✅ APPROVAL LOG
    permission.approvalHistory.push({
      stage: permission.currentStage,
      action: "approved",
      remarks: remark,
      doneBy: req.user.userId,
    });

    // 🔁 MOVE TO NEXT STAGE
    const nextStage = getNextStage(
      permission.currentStage,
      permission.resourceType,
    );

    permission.currentStage = nextStage;
    permission.currentStatus =
      nextStage === "completed" ? "approved" : "pending";

    await permission.save();
    if (permission.currentStatus === "approved") {
      await Permission.updateMany(
        {
          _id: { $ne: permission._id },
          resourceType: permission.resourceType,
          dateRequestedFor: permission.dateRequestedFor,
          currentStatus: "pending",
          startTime: { $lt: permission.endTime },
          endTime: { $gt: permission.startTime },
        },
        {
          $set: { currentStatus: "rejected" },
          $push: {
            approvalHistory: {
              stage: "system",
              action: "rejected",
              remarks: "Auto-rejected due to slot being allocated",
            },
          },
        },
      );
    }

    return res.status(200).json({
      success: true,
      message: "Permission approved successfully",
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: "Permission approval failed",
      errMessage: err.message,
    });
  }
};

// Reject permission
module.exports.rejectPermission = async (req, res) => {
  const { id } = req.params;
  const { remark } = req.body;

  try {
    // 🔥 FETCH PERMISSION FIRST
    const permission = await Permission.findById(id);
    if (!permission) {
      return res.status(404).json({
        success: false,
        message: "Permission request not found",
      });
    }

    // 🔒 IF ALREADY REJECTED → BLOCK FOREVER
    if (permission.currentStatus === "rejected") {
      return res.status(403).json({
        success: false,
        message:
          "This permission request is already rejected and cannot be modified",
      });
    }

    // 🔥 FETCH LOGGED-IN USER
    const user = await User.findById(req.user.userId).select("email");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    const userEmail = user.email.toLowerCase().trim();

    // ✅ FACULTY EMAIL CHECK
    const facultyRole = Object.keys(facultyEmails).find(
      (role) => facultyEmails[role].toLowerCase() === userEmail,
    );

    if (!facultyRole) {
      return res.status(403).json({
        success: false,
        message: "Only faculty can reject permissions",
      });
    }

    // ✅ STAGE CHECK
    const facultyStage =
      facultyRole === "Faculty1"
        ? "stage1"
        : facultyRole === "Faculty2"
          ? "stage2"
          : facultyRole === "Faculty3"
            ? "stage3"
            : "stage4";

    if (permission.currentStage !== facultyStage) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to reject at this stage",
      });
    }

    // ✅ REJECTION LOG
    permission.approvalHistory.push({
      stage: permission.currentStage,
      action: "rejected",
      remarks: remark,
      doneBy: req.user.userId,
    });

    permission.currentStatus = "rejected";
    await permission.save();

    return res.status(200).json({
      success: true,
      message: "Permission rejected successfully",
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: "Permission rejection failed",
      errMessage: err.message,
    });
  }
};

// GET /api/v1/permissions/calendar?month=2&year=2026
module.exports.getCalendarPermissions = async (req, res) => {
  const { month, year } = req.query;

  try {
    // 🔥 Fetch logged-in user
    const user = await User.findById(req.user.userId).select("roleModel");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    // 🔒 Only Team can access this calendar API
    if (user.roleModel !== "Team") {
      return res.status(403).json({
        success: false,
        message: "Only team members can view the booking calendar",
      });
    }

    // 📅 Month range
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0, 23, 59, 59);

    // 🔎 Fetch ALL approved bookings (from all teams)
    const permissions = await Permission.find({
      currentStatus: "approved",
      isDeleted: { $ne: true },
      dateRequestedFor: { $gte: start, $lte: end },
    })
      .populate("requestedBy", "name")
      .select(
        "teamName resourceType eventName dateRequestedFor startTime endTime",
      )
      .sort({ dateRequestedFor: 1, startTime: 1 });

    return res.status(200).json({
      success: true,
      message: "Calendar bookings fetched successfully",
      data: permissions,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: "Failed to load calendar data",
      errMessage: err.message,
    });
  }
};

// Get available resources
module.exports.getAvailableResources = async (req, res) => {
  const resources = [
    { id: "auditorium", name: "Auditorium" },
    { id: "seminar-hall", name: "Seminar Hall" },
    { id: "classroom", name: "Classroom" },
    { id: "lab", name: "Computer Lab" },
  ];

  res.status(200).json({
    success: true,
    message: "Resources fetched successfully",
    data: resources,
  });
};
