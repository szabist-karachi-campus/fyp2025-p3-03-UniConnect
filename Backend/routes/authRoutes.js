const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  registerStudent,
  loginStudent,
  registerInstitute,
  loginInstitute,
  registerAdmin,
  loginAdmin,
  changePassword,
  forgotPassword,
} = require("../controllers/authController");

// Student routes
router.post("/student/register", registerStudent);
router.post("/student/login", loginStudent);
// router.post("/student/change-password", protect, changePassword);
// router.post("/student/forgot-password", forgotPassword);

// Institute routes
router.post("/institute/register", registerInstitute);
router.post("/institute/login", loginInstitute);

// Admin routes
router.post("/admin/register", registerAdmin);
router.post("/admin/login", loginAdmin);

router.put("/change-password", protect, changePassword);
router.post("/forgot-password", forgotPassword);

module.exports = router;
