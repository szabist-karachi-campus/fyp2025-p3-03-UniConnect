// routes/instituteRoutes.js
const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  getInstituteProfile,
  updateInstituteProfile,
  uploadProfilePicture,
  getStudentApplications,
  updateApplicationStatus,
  createSupportTicket,
  replyToSupportTicket,
  getInstituteSupportTickets,
  closeSupportTicket,
  getInstituteDashboard,
} = require("../controllers/instituteController");

// Profile routes

router.get("/profile", protect, getInstituteProfile);
router.put("/profile", protect, uploadProfilePicture, updateInstituteProfile);
router.get("/applications", protect, getStudentApplications);
router.put("/applications/:applicationId", protect, updateApplicationStatus);
router.post("/support-ticket", protect, createSupportTicket);
router.post("/support-ticket/:ticketId/reply", protect, replyToSupportTicket);
router.get("/support-tickets", protect, getInstituteSupportTickets);
router.put("/support-ticket/:ticketId/close", protect, closeSupportTicket);
router.get("/dashboard", protect, getInstituteDashboard);

module.exports = router;
