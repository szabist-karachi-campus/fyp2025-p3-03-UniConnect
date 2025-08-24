const multer = require("multer");
const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");
const Student = require("../models/Student");
const Institute = require("../models/Institute");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const studentId = req.user.id;
    const dir = `uploads/${studentId}`;
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedFileTypes = [".pdf", ".doc", ".docx", ".jpg", ".jpeg", ".png"];
  const extname = path.extname(file.originalname).toLowerCase();
  if (allowedFileTypes.includes(extname)) {
    return cb(null, true);
  }
  cb(
    new Error(
      "Invalid file type. Only PDF, DOC, DOCX, JPG, JPEG, and PNG files are allowed."
    )
  );
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB file size limit
});

exports.submitAdmissionForm = async (req, res) => {
  try {
    const admissionForm = JSON.parse(req.body.admissionForm);

    // Handle both new file uploads and existing attachments
    const attachments = [];

    // Add new file uploads
    if (req.files && req.files.length > 0) {
      req.files.forEach((file) => {
        attachments.push({
          fileName: file.filename,
          filePath: file.path,
        });
      });
    }

    // Add existing attachments from request body
    if (req.body.attachments) {
      const existingAttachments = Array.isArray(req.body.attachments)
        ? req.body.attachments
        : [req.body.attachments];

      existingAttachments.forEach((attachment) => {
        try {
          // If it's a JSON string (existing attachment), parse it
          if (typeof attachment === "string") {
            const parsed = JSON.parse(attachment);
            if (parsed.isExisting && parsed._id) {
              attachments.push({
                fileName: parsed.fileName,
                filePath: parsed.filePath,
                _id: parsed._id,
              });
            }
          }
        } catch (e) {
          console.log("Error parsing existing attachment:", e);
        }
      });
    }

    console.log("Final attachments array:", attachments);

    const student = await Student.findById(req.user.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    student.admissionForm = {
      personalInformation: admissionForm.personalInformation || {},
      academicBackground: admissionForm.academicBackground || [],
      programOfInterest: admissionForm.programOfInterest || {},
      attachments: attachments,
    };

    const updatedStudent = await student.save();

    res.status(200).json({
      message: "Admission form submitted successfully",
      admissionForm: updatedStudent.admissionForm,
    });
  } catch (error) {
    console.error("Error submitting admission form:", error);
    res.status(500).json({
      message: "Error submitting admission form",
      error: error.message,
    });
  }
};

module.exports.upload = upload.array("attachments", 5);

exports.getAdmissionForm = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    if (!student.admissionForm) {
      return res.status(404).json({ message: "Admission form not found" });
    }

    res.status(200).json({ admissionForm: student.admissionForm });
  } catch (error) {
    console.error("Error retrieving admission form:", error);
    res.status(500).json({
      message: "Error retrieving admission form",
      error: error.message,
    });
  }
};

// exports.submitApplication = async (req, res) => {
//   try {
//     const { instituteId, applicationForm } = req.body;
//     const studentId = req.user.id; // Assuming this is set by your authentication middleware

//     // Validate instituteId
//     if (!mongoose.Types.ObjectId.isValid(instituteId)) {
//       return res.status(400).json({ message: "Invalid institute ID" });
//     }

//     // Find the student
//     const student = await Student.findById(studentId);
//     if (!student) {
//       return res.status(404).json({ message: "Student not found" });
//     }

//     // Find the institute
//     const institute = await Institute.findById(instituteId);
//     if (!institute) {
//       return res.status(404).json({ message: "Institute not found" });
//     }

//     // Create new application
//     const newApplication = {
//       instituteId,
//       status: "pending",
//       submissionDate: new Date(),
//       applicationForm: applicationForm || student.admissionForm, // Use provided form or default to student's admission form
//     };

//     // Add application to student's applications array
//     student.applications.push(newApplication);
//     await student.save();

//     // Add application to institute's applications array
//     institute.applications.push({
//       studentId: student._id,
//       status: "pending",
//       submissionDate: new Date(),
//       applicationForm: newApplication.applicationForm,
//     });
//     await institute.save();

//     res.status(201).json({
//       message: "Application submitted successfully",
//       application: newApplication,
//     });
//   } catch (error) {
//     console.error("Error submitting application:", error);
//     res
//       .status(500)
//       .json({ message: "Error submitting application", error: error.message });
//   }
// };

exports.submitApplication = async (req, res) => {
  try {
    const { instituteId, selectedProgram } = req.body;
    const studentId = req.user.id;

    console.log("=== APPLICATION SUBMISSION DEBUG ===");
    console.log("Request body:", req.body);
    console.log("Student ID:", studentId);
    console.log("Institute ID:", instituteId);
    console.log("Selected Program:", selectedProgram);

    // Validate inputs
    if (!mongoose.Types.ObjectId.isValid(instituteId)) {
      return res.status(400).json({ message: "Invalid institute ID" });
    }

    if (!selectedProgram) {
      return res.status(400).json({ message: "Please select a program" });
    }

    // Find the student
    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Check if student has an admission form
    if (!student.admissionForm) {
      return res.status(400).json({
        message: "Please complete your admission form before applying",
      });
    }

    // Find the institute
    const institute = await Institute.findById(instituteId);
    if (!institute) {
      return res.status(404).json({ message: "Institute not found" });
    }

    // Check if the selected program exists in the institute
    const programExists = institute.profile.programs.find(
      (program) => program.programName === selectedProgram
    );
    if (!programExists) {
      return res.status(400).json({ message: "Selected program not found" });
    }

    // Check if student has already applied to this institute for this program
    const existingApplication = student.applications.find(
      (app) =>
        app.instituteId.toString() === instituteId &&
        app.selectedProgram === selectedProgram
    );
    if (existingApplication) {
      return res.status(400).json({
        message: "You have already applied to this program at this institute",
      });
    }

    // Create new application with selected program
    const newApplication = {
      instituteId,
      selectedProgram,
      status: "pending",
      submissionDate: new Date(),
      applicationForm: student.admissionForm,
    };

    console.log("New application object:", newApplication);

    // Add application to student's applications array
    student.applications.push(newApplication);
    await student.save();

    // Add application to institute's applications array
    institute.applications.push({
      studentId: student._id,
      selectedProgram,
      status: "pending",
      submissionDate: new Date(),
      applicationForm: newApplication.applicationForm,
    });
    await institute.save();

    console.log("Application saved successfully");

    res.status(201).json({
      message: `Application submitted successfully for ${selectedProgram}`,
      application: newApplication,
    });
  } catch (error) {
    console.error("Error submitting application:", error);
    res
      .status(500)
      .json({ message: "Error submitting application", error: error.message });
  }
};

exports.getStudentApplications = async (req, res) => {
  try {
    const studentId = req.user.id;

    const student = await Student.findById(studentId).populate({
      path: "applications.instituteId",
      select: "name",
    });

    if (!student) {
      return res
        .status(404)
        .json({ success: false, message: "Student not found" });
    }

    const applications = student.applications.map((app) => ({
      applicationId: app._id, // This is the applicationId
      instituteName: app.instituteId.name,
      status: app.status,
      comments: app.comments,
      submissionDate: app.submissionDate,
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

exports.getAppliedInstitutes = async (req, res) => {
  try {
    const studentId = req.user.id; // Assuming this is set by your authentication middleware

    const student = await Student.findById(studentId).populate({
      path: "applications.instituteId",
      select: "name",
    });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const appliedInstitutes = student.applications.map((application) => ({
      instituteName: application.instituteId.name,
      selectedProgram: application.selectedProgram,
      status: application.status,
      comments: application.comments,
      submissionDate: application.submissionDate,
    }));

    res.status(200).json({
      success: true,
      count: appliedInstitutes.length,
      data: appliedInstitutes,
    });
  } catch (error) {
    console.error("Error fetching applied institutes:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching applied institutes",
      error: error.message,
    });
  }
};

exports.getAllInstituteProfiles = async (req, res) => {
  try {
    const studentId = req.user.id;

    // Extract query parameters for filtering
    const { city, program, hasScholarship, financialAid, search } = req.query;

    // Fetch the student's favorites
    const student = await Student.findById(studentId).select("favorites");

    if (!student) {
      return res
        .status(404)
        .json({ success: false, message: "Student not found" });
    }

    const favoriteInstituteIds = student.favorites.map((id) => id.toString());

    // Build dynamic query based on filters
    let query = {};

    if (city) {
      query["profile.info.city"] = { $regex: city, $options: "i" };
    }

    if (program) {
      query["profile.programs.programName"] = {
        $regex: program,
        $options: "i",
      };
    }

    if (hasScholarship === "true") {
      query["profile.scholarships.0"] = { $exists: true };
    }

    if (financialAid === "true") {
      query["profile.programs.financialAidAvailable"] = true;
    }

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    const institutes = await Institute.find(query, {
      name: 1,
      _id: 1,
      "profile.info.profilePicture": 1,
      "profile.info.applicationDeadline": 1,
      "profile.info.city": 1,
      "profile.programs": 1,
      "profile.scholarships.name": 1,
    });

    if (institutes.length === 0) {
      return res.status(404).json({ message: "No institute profiles found" });
    }

    const formattedInstitutes = institutes.map((institute) => ({
      id: institute._id,
      name: institute.name,
      profilePicture: institute.profile?.info?.profilePicture,
      applicationDeadline: institute.profile?.info?.applicationDeadline,
      city: institute.profile?.info?.city,
      programs: institute.profile?.programs || [],
      fees: institute.profile?.programs?.map((program) => program.fees) || [],
      financialAidAvailable:
        institute.profile?.programs?.some(
          (program) => program.financialAidAvailable
        ) || false,
      HasScholarship: institute.profile?.scholarships?.length > 0 || false,
      favourite: favoriteInstituteIds.includes(institute._id.toString()),
    }));

    res.status(200).json({
      success: true,
      count: formattedInstitutes.length,
      data: formattedInstitutes,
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

exports.getInstituteProfile = async (req, res) => {
  try {
    const { instituteId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(instituteId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid institute ID" });
    }

    const institute = await Institute.findById(instituteId, {
      name: 1,
      email: 1,
      "profile.info": 1,
      "profile.programs": 1,
      "profile.scholarships": 1,
    });

    if (!institute) {
      return res
        .status(404)
        .json({ success: false, message: "Institute not found" });
    }

    const formattedInstitute = {
      id: institute._id,
      name: institute.name,
      email: institute.email,
      info: institute.profile.info,
      programs: institute.profile.programs,
      scholarships: institute.profile.scholarships,
    };

    res.status(200).json({
      success: true,
      data: formattedInstitute,
    });
  } catch (error) {
    console.error("Error fetching institute profile:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching institute profile",
      error: error.message,
    });
  }
};

exports.markInstituteFavorite = async (req, res) => {
  try {
    const { instituteId } = req.params;
    const studentId = req.user.id;

    if (!mongoose.Types.ObjectId.isValid(instituteId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid institute ID" });
    }

    const student = await Student.findById(studentId);
    if (!student) {
      return res
        .status(404)
        .json({ success: false, message: "Student not found" });
    }

    const institute = await Institute.findById(instituteId);
    if (!institute) {
      return res
        .status(404)
        .json({ success: false, message: "Institute not found" });
    }

    const isFavorite = student.favorites.includes(instituteId);
    if (isFavorite) {
      // Remove from favorites
      student.favorites = student.favorites.filter(
        (id) => id.toString() !== instituteId
      );
    } else {
      // Add to favorites
      student.favorites.push(instituteId);
    }

    await student.save();

    res.status(200).json({
      success: true,
      message: isFavorite
        ? "Institute removed from favorites"
        : "Institute added to favorites",
      isFavorite: !isFavorite,
    });
  } catch (error) {
    console.error("Error marking institute as favorite:", error);
    res.status(500).json({
      success: false,
      message: "Error marking institute as favorite",
      error: error.message,
    });
  }
};

exports.getFavoriteInstitutes = async (req, res) => {
  try {
    const studentId = req.user.id;

    const student = await Student.findById(studentId).populate({
      path: "favorites",
      select:
        "name profile.info.profilePicture profile.info.applicationDeadline profile.programs profile.scholarships",
    });

    if (!student) {
      return res
        .status(404)
        .json({ success: false, message: "Student not found" });
    }

    const favoriteInstituteIds = student.favorites.map((institute) =>
      institute._id.toString()
    );

    const favoriteInstitutes = student.favorites.map((institute) => {
      const fees = institute.profile.programs
        .map((program) => program.fees)
        .flat();
      const financialAidAvailable = institute.profile.programs.some(
        (program) => program.financialAidAvailable
      );

      return {
        id: institute._id,
        name: institute.name,
        profilePicture: institute.profile.info.profilePicture,
        applicationDeadline: institute.profile.info.applicationDeadline,
        fees: fees,
        financialAidAvailable: financialAidAvailable,
        HasScholarship: institute.profile.scholarships.length > 0,
        favourite: favoriteInstituteIds.includes(institute._id.toString()),
      };
    });

    res.status(200).json({
      success: true,
      count: favoriteInstitutes.length,
      data: favoriteInstitutes,
    });
  } catch (error) {
    console.error("Error fetching favorite institutes:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching favorite institutes",
      error: error.message,
    });
  }
};

exports.createSupportTicket = async (req, res) => {
  try {
    const { issue } = req.body;

    if (!issue) {
      return res.status(400).json({ message: "Issue is required" });
    }
    const student = await Student.findById(req.user._id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const newTicket = {
      ticketId: new mongoose.Types.ObjectId(),
      userType: "student",
      userId: student._id,
      issue,
      status: "open",
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    student.supportTickets.push(newTicket);
    await student.save();

    res.status(201).json({
      message: "Support ticket created successfully",
      ticket: newTicket,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating support ticket", error: error.message });
  }
};

exports.closeSupportTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const student = await Student.findById(req.user.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const ticket = student.supportTickets.find(
      (t) => t.ticketId.toString() === ticketId
    );

    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    ticket.status = "closed";
    ticket.updatedAt = new Date();

    await student.save();

    res.status(200).json({
      message: "Support ticket closed successfully",
      ticket,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error closing support ticket", error: error.message });
  }
};

exports.replyToSupportTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const { message } = req.body;
    const student = await Student.findById(req.user.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const ticket = student.supportTickets.find(
      (t) => t.ticketId.toString() === ticketId
    );

    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    ticket.messages.push({
      fromAdmin: false,
      message,
      date: new Date(),
    });

    await student.save();

    res.status(200).json({
      message: "Reply added successfully",
      ticket,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error replying to support ticket",
      error: error.message,
    });
  }
};

exports.getStudentSupportTickets = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      message: "Support tickets retrieved successfully",
      tickets: student.supportTickets,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving support tickets",
      error: error.message,
    });
  }
};

exports.getStudentDashboard = async (req, res) => {
  try {
    const studentId = req.user._id;

    // Fetch student data with populated applications
    const student = await Student.findById(studentId)
      .populate({
        path: "applications.instituteId",
        select: "name profile.programs",
      })
      .lean();

    if (!student) {
      return res
        .status(404)
        .json({ success: false, message: "Student not found" });
    }

    // Get total number of institutes
    const totalInstitutes = await Institute.countDocuments();

    // Get applied institutes count
    const appliedInstitutesCount = student.applications.length;

    // Get accepted applications count
    const acceptedApplicationsCount = student.applications.filter(
      (app) => app.status === "accepted"
    ).length;

    // Get top 3 listed institutes
    const top3Institutes = await Institute.find()
      .sort({ "profile.info.applicationDeadline": 1 })
      .limit(3)
      .select("name profile.info.applicationDeadline")
      .lean();

    // Get student's applications with required information
    // const studentApplications = student.applications.map((app) => ({
    //   instituteName: app.instituteId?.name || "Unknown Institute",
    //   program: app.applicationForm.programOfInterest.major,
    //   status: app.status,
    // }));
    const studentApplications = student.applications.map((app) => {
      console.log(app.instituteId?.name); // Log each institute name or undefined/null if missing

      return {
        instituteName: app.instituteId?.name || "Unknown Institute",
        program: app.applicationForm?.programOfInterest?.major || "N/A",
        status: app.status,
      };
    });

    res.status(200).json({
      success: true,
      data: {
        totalInstitutes,
        appliedInstitutesCount,
        acceptedApplicationsCount,
        top3Institutes,
        studentApplications,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
