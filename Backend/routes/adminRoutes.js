const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  closeTicket,
  replyToTicket,
  getAllTickets,
  createSupportTicket,
  getAdminDashboard,
} = require("../controllers/adminController");

router.put("/support-ticket/:ticketId/close", protect, closeTicket);
router.post("/ticket/:ticketId/reply", protect, replyToTicket);
router.get("/support-tickets", protect, getAllTickets);
router.post("/support-ticket", protect, createSupportTicket);
router.get("/dashboard", protect, getAdminDashboard);

module.exports = router;
