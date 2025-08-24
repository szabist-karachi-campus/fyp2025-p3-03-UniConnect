const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  upload,
  submitAdmissionForm,
  getAdmissionForm,
  submitApplication,
  getStudentApplications,
  getAppliedInstitutes,
  getAllInstituteProfiles,
  getInstituteProfile,
  markInstituteFavorite,
  getFavoriteInstitutes,
  createSupportTicket,
  closeSupportTicket,
  replyToSupportTicket,
  getStudentSupportTickets,
  getStudentDashboard,
} = require("../controllers/studentController");

// Admission form routes
router.post("/admission-form", protect, upload, submitAdmissionForm);
router.get("/admission-form", protect, getAdmissionForm);
router.post("/apply", protect, submitApplication);
router.get("/application", protect, getStudentApplications);
router.get("/applied-institutes", protect, getAppliedInstitutes);
router.get("/instituteprofiles", protect, getAllInstituteProfiles);
router.get("/instituteprofile/:instituteId", protect, getInstituteProfile);
router.post("/favorite/:instituteId", protect, markInstituteFavorite);
router.get("/favorites", protect, getFavoriteInstitutes);
router.post("/support-ticket", protect, createSupportTicket);
router.put("/support-ticket/:ticketId/close", protect, closeSupportTicket);
router.post("/ticket/:ticketId/reply", protect, replyToSupportTicket);
router.get("/support-tickets", protect, getStudentSupportTickets);
router.get("/dashboard", protect, getStudentDashboard);

module.exports = router;

// Profile routes
// router.get("/profile", protect, getStudentProfile);
// router.put("/profile", protect, updateStudentProfile);

// Application routes (placeholder for future implementation)
// router.get("/applications", protect, (req, res) => {
//   res
//     .status(501)
//     .json({ message: "Get applications functionality not implemented yet" });
// });

// // Inbox routes (placeholder for future implementation)
// router.get("/inbox", protect, (req, res) => {
//   res.status(501).json({ message: "Inbox functionality not implemented yet" });
// });

// Support ticket routes (placeholder for future implementation)
// router.get("/support-tickets", protect, (req, res) => {
//   res
//     .status(501)
//     .json({ message: "Support tickets functionality not implemented yet" });
// });
