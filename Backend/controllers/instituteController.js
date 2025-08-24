// const Institute = require("../models/Institute");
// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");

// // Multer configuration
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     const dir = "uploads/institute-profiles";
//     fs.mkdirSync(dir, { recursive: true });
//     cb(null, dir);
//   },
//   filename: (req, file, cb) => {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     cb(
//       null,
//       file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname)
//     );
//   },
// });

// const fileFilter = (req, file, cb) => {
//   if (file != null) {
//     cb(null, true);
//   } else {
//     cb(new Error("Not an image! Please upload only images."), false);
//   }
// };

// const upload = multer({
//   storage: storage,
//   fileFilter: fileFilter,
//   limits: {
//     fileSize: 5 * 1024 * 1024, // 5MB
//   },
// });

// exports.updateInstituteProfile = async (req, res) => {
//   try {
//     const institute = await Institute.findById(req.user.id);

//     if (!institute) {
//       return res.status(404).json({ message: "Institute not found" });
//     }

//     // Update profile data
//     if (req.body.profile) {
//       institute.profile = JSON.parse(req.body.profile);
//     }

//     // Handle profile picture upload
//     if (req.file) {
//       // Delete old profile picture if it exists
//       if (institute.profile.info && institute.profile.info.profilePicture) {
//         const oldPicturePath = path.join(
//           __dirname,
//           "..",
//           institute.profile.info.profilePicture
//         );
//         if (fs.existsSync(oldPicturePath)) {
//           fs.unlinkSync(oldPicturePath);
//         }
//       }

//       // Update with new profile picture
//       institute.profile.info = institute.profile.info || {};
//       institute.profile.info.profilePicture = req.file.path;
//     }

//     // Save the updated institute document
//     await institute.save();

//     res.status(200).json({
//       message: "Institute profile updated successfully",
//       profile: institute.profile,
//     });
//   } catch (error) {
//     console.error("Error updating institute profile:", error);
//     res.status(500).json({
//       message: "Error updating institute profile",
//       error: error.message,
//     });
//   }
// };

const Institute = require("../models/Institute");
const Student = require("../models/Student");
const Admin = require("../models/Admin");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const mongoose = require("mongoose");

// Multer setup for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = `uploads/institute-profile-pictures`;
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    const allowedFileTypes = [".jpg", ".jpeg", ".png"];
    const extname = path.extname(file.originalname).toLowerCase();
    if (allowedFileTypes.includes(extname)) {
      return cb(null, true);
    }
    cb(new Error("Only JPG, JPEG, and PNG files are allowed."));
  },
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB file size limit
});

// exports.updateInstituteProfile = async (req, res) => {
//   debugger;
//   try {
//     const instituteId = req.user.id; // Assume `req.user.id` is populated by `protect` middleware
//     const { info, programs, scholarships } = req.body;

//     // Find the institute
//     const institute = await Institute.findById(instituteId);
//     if (!institute) {
//       return res.status(404).json({ message: "Institute not found" });
//     }

//     // Update profile fields
//     if (info) {
//       institute.profile.info = {
//         ...institute.profile.info,
//         ...JSON.parse(info),
//       };
//     }
//     if (programs) {
//       institute.profile.programs = JSON.parse(programs);
//     }
//     if (scholarships) {
//       institute.profile.scholarships = JSON.parse(scholarships);
//     }

//     // Handle profile picture upload
//     if (req.file) {
//       const profilePicturePath = req.file.path;

//       // Remove the old profile picture if exists
//       if (institute.profile.info.profilePicture) {
//         fs.unlinkSync(institute.profile.info.profilePicture);
//       }

//       // Update with the new profile picture path
//       institute.profile.info.profilePicture = profilePicturePath;
//     }

//     const updatedInstitute = await institute.save();

//     res.status(200).json({
//       message: "Profile updated successfully",
//       profile: updatedInstitute.profile,
//     });
//   } catch (error) {
//     console.error("Error updating profile:", error);
//     res.status(500).json({
//       message: "Error updating profile",
//       error: error.message,
//     });
//   }
// };

exports.updateInstituteProfile = async (req, res) => {
  try {
    const instituteId = req.user.id;
    const institute = await Institute.findById(instituteId);
    if (!institute) {
      return res.status(404).json({ message: "Institute not found" });
    }

    // Parse the profile data
    let profileData;
    try {
      profileData = JSON.parse(req.body.profile);
    } catch (parseError) {
      console.error("Error parsing profile data:", parseError);
      return res.status(400).json({ message: "Invalid profile data format" });
    }

    // Update profile fields
    if (profileData.info) {
      institute.profile.info = {
        ...institute.profile.info,
        ...profileData.info,
      };
    }
    if (Array.isArray(profileData.programs)) {
      institute.profile.programs = profileData.programs;
    }
    if (Array.isArray(profileData.scholarships)) {
      institute.profile.scholarships = profileData.scholarships;
    }

    // Handle profile picture upload
    if (req.file) {
      const profilePicturePath = req.file.path;

      // Remove the old profile picture if exists
      if (institute.profile.info.profilePicture) {
        try {
          fs.unlinkSync(institute.profile.info.profilePicture);
        } catch (unlinkError) {
          console.error("Error deleting old profile picture:", unlinkError);
        }
      }

      // Update with the new profile picture path
      institute.profile.info.profilePicture = profilePicturePath;
    }

    const updatedInstitute = await institute.save();

    res.status(200).json({
      message: "Profile updated successfully",
      profile: updatedInstitute.profile,
    });
  } catch (error) {
    console.error("Error updating profile:", error);
    res.status(500).json({
      message: "Error updating profile",
      error: error.message,
    });
  }
};

exports.uploadProfilePicture = upload.single("profilePicture");

exports.getInstituteProfile = async (req, res) => {
  try {
    const institute = await Institute.findById(req.user.id);

    if (!institute) {
      return res.status(404).json({ message: "Institute not found" });
    }

    res.status(200).json({
      profile: institute.profile,
    });
  } catch (error) {
    console.error("Error retrieving institute profile:", error);
    res.status(500).json({
      message: "Error retrieving institute profile",
      error: error.message,
    });
  }
};

exports.uploadProfilePicture = upload.single("profilePicture");

exports.getAllInstituteProfiles = async (req, res) => {
  try {
    const institutes = await Institute.find(
      {},
      {
        name: 1,
        _id: 1,
        "profile.info": 1,
        "profile.programs": 1,
        "profile.scholarships": 1,
      }
    );

    if (institutes.length === 0) {
      return res.status(404).json({ message: "No institute profiles found" });
    }

    res.status(200).json({
      success: true,
      count: institutes.length,
      data: institutes,
    });
  } catch (error) {
    console.error("Error fetching institute profiles:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching institute profiles",
      error: error.message,
    });
  }
};
exports.getStudentApplications = async (req, res) => {
  try {
    const instituteId = req.user.id; // Assuming this is set by your authentication middleware

    const institute = await Institute.findById(instituteId).populate({
      path: "applications.studentId",
      select: "name email",
    });

    if (!institute) {
      return res
        .status(404)
        .json({ success: false, message: "Institute not found" });
    }

    const applications = institute.applications.map((app) => ({
      id: app._id,
      studentName: app.studentId.name,
      studentEmail: app.studentId.email,
      selectedProgram: app.selectedProgram,
      status: app.status,
      comments: app.comments,
      reviewDate: app.reviewDate,
      applicationForm: app.applicationForm,
    }));

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    console.error("Error fetching student applications:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching student applications",
      error: error.message,
    });
  }
};

exports.updateApplicationStatus = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { status, comments } = req.body;
    const instituteId = req.user.id;

    if (!mongoose.Types.ObjectId.isValid(applicationId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid application ID" });
    }

    if (!["pending", "accepted", "rejected", "comments"].includes(status)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid status" });
    }

    const institute = await Institute.findById(instituteId);

    if (!institute) {
      return res
        .status(404)
        .json({ success: false, message: "Institute not found" });
    }

    const application = institute.applications.id(applicationId);

    if (!application) {
      return res
        .status(404)
        .json({ success: false, message: "Application not found" });
    }

    // Update institute's application record
    application.status = status;
    if (comments) {
      application.comments = comments;
    }
    application.reviewDate = new Date();

    await institute.save();

    // Update student's application record
    const student = await Student.findById(application.studentId);

    if (!student) {
      return res
        .status(404)
        .json({ success: false, message: "Student not found" });
    }

    const studentApplication = student.applications.find(
      (app) => app.instituteId.toString() === instituteId
    );

    if (studentApplication) {
      studentApplication.status = status;
      if (comments) {
        studentApplication.comments = comments;
      }
      await student.save();
    } else {
      return res
        .status(404)
        .json({ success: false, message: "Student application not found" });
    }

    res.status(200).json({
      success: true,
      message:
        "Application status updated successfully for both institute and student",
      data: {
        instituteApplication: application,
        studentApplication: studentApplication,
      },
    });
  } catch (error) {
    console.error("Error updating application status:", error);
    res.status(500).json({
      success: false,
      message: "Error updating application status",
      error: error.message,
    });
  }
};

// Create a support ticket
exports.createSupportTicket = async (req, res) => {
  try {
    const { issue } = req.body;
    const institute = await Institute.findById(req.user.id);

    if (!institute) {
      return res.status(404).json({ message: "Institute not found" });
    }

    const newTicket = {
      ticketId: new mongoose.Types.ObjectId(),
      userType: "institute",
      userId: institute._id,
      issue,
      status: "open",
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    institute.supportTickets.push(newTicket);
    await institute.save();

    // Update Admin model
    const admin = await Admin.findOne();
    if (admin) {
      admin.supportTickets.push({
        ...newTicket,
        instituteName: institute.name,
        instituteEmail: institute.email,
      });
      await admin.save();
    }

    res.status(201).json({
      message: "Support ticket created successfully",
      ticket: newTicket,
    });
  } catch (error) {
    console.error("Error in createSupportTicket:", error);
    res.status(500).json({
      message: "Error creating support ticket",
      error: error.message,
    });
  }
};

// Reply to a support ticket
exports.replyToSupportTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const { message } = req.body;
    const institute = await Institute.findById(req.user.id);

    if (!institute) {
      return res.status(404).json({ message: "Institute not found" });
    }

    const ticket = institute.supportTickets.find(
      (t) => t.ticketId.toString() === ticketId
    );

    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    const newMessage = {
      fromAdmin: false,
      message,
      date: new Date(),
    };

    ticket.messages.push(newMessage);
    ticket.status = "open";
    ticket.updatedAt = new Date();

    await institute.save();

    // Update Admin model
    const admin = await Admin.findOne();
    if (admin) {
      const adminTicket = admin.supportTickets.find(
        (t) => t.ticketId && t.ticketId.toString() === ticketId
      );
      if (adminTicket) {
        adminTicket.messages.push(newMessage);
        adminTicket.status = "open";
        adminTicket.updatedAt = new Date();
        await admin.save();
      }
    }

    res.status(200).json({
      message: "Reply added successfully",
      ticket,
    });
  } catch (error) {
    console.error("Error in replyToSupportTicket:", error);
    res.status(500).json({
      message: "Error replying to support ticket",
      error: error.message,
    });
  }
};

// Close a support ticket
exports.closeSupportTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const institute = await Institute.findById(req.user.id);

    if (!institute) {
      return res.status(404).json({ message: "Institute not found" });
    }

    const ticket = institute.supportTickets.find(
      (t) => t.ticketId && t.ticketId.toString() === ticketId
    );

    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    ticket.status = "closed";
    ticket.updatedAt = new Date();

    await institute.save();

    // Update Admin model
    const admin = await Admin.findOne();
    if (admin) {
      const adminTicket = admin.supportTickets.find(
        (t) => t.ticketId && t.ticketId.toString() === ticketId
      );
      if (adminTicket) {
        adminTicket.status = "closed";
        adminTicket.updatedAt = new Date();
        await admin.save();
      }
    }

    res.status(200).json({
      message: "Support ticket closed successfully",
      ticket,
    });
  } catch (error) {
    console.error("Error in closeSupportTicket:", error);
    res.status(500).json({
      message: "Error closing support ticket",
      error: error.message,
    });
  }
};

// Get all support tickets for an institute
exports.getInstituteSupportTickets = async (req, res) => {
  try {
    const institute = await Institute.findById(req.user.id);

    if (!institute) {
      return res.status(404).json({ message: "Institute not found" });
    }

    res.status(200).json({
      message: "Support tickets retrieved successfully",
      tickets: institute.supportTickets,
    });
  } catch (error) {
    console.error("Error in getInstituteSupportTickets:", error);
    res.status(500).json({
      message: "Error retrieving support tickets",
      error: error.message,
    });
  }
};

exports.getInstituteDashboard = async (req, res) => {
  try {
    const instituteId = req.user._id;

    // Fetch institute data with populated applications
    const institute = await Institute.findById(instituteId)
      .populate({
        path: "applications.studentId",
        select: "name admissionForm.programOfInterest",
      })
      .lean();

    if (!institute) {
      return res
        .status(404)
        .json({ success: false, message: "Institute not found" });
    }

    // Get total number of students applied
    const totalAppliedStudents = institute.applications.length;

    // Get accepted students count
    const acceptedStudentsCount = institute.applications.filter(
      (app) => app.status === "accepted"
    ).length;

    // Get programs offered
    const programsOffered = institute.profile.programs.map(
      (program) => program.programName
    );

    // Get top 3 students (based on application date, you might want to change this criteria)
    const top3Students = institute.applications
      .sort((a, b) => b.reviewDate - a.reviewDate)
      .slice(0, 3)
      .map((app) => ({
        studentName: app.studentId.name,
        program: app.applicationForm.programOfInterest.major,
        status: app.status,
      }));

    res.status(200).json({
      success: true,
      data: {
        totalAppliedStudents,
        acceptedStudentsCount,
        programsOffered,
        top3Students,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
