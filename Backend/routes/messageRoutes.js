// routes/messageRoutes.js
const express = require("express");
const router = express.Router();
const messageController = require("../controllers/messageController");
const { protect } = require("../middleware/authMiddleware.js");

// Set userType middleware
const setUserType = (type) => (req, res, next) => {
  req.userType = type;
  next();
};

// Get all messages
router.get(
  "/student/messages",
  protect,
  setUserType("student"),
  messageController.getMessages
);

router.get(
  "/institute/messages",
  protect,
  setUserType("institute"),
  messageController.getMessages
);

// Reply to a message
router.post(
  "/institute/message/:messageId/reply", // Replying to a specific message
  protect,
  setUserType("institute"),
  messageController.replyToMessage
);

router.post(
  "/student/message/:messageId/reply", // Replying to a specific message
  protect,
  setUserType("student"),
  messageController.replyToMessage
);

// Send a message
router.post(
  "/student/send-message",
  protect,
  setUserType("student"),
  messageController.sendMessage
);

router.post(
  "/institute/send-message",
  protect,
  setUserType("institute"),
  messageController.sendMessage
);

// Mark message as read
router.put(
  "/student/message/:messageId/read",
  protect,
  setUserType("student"),
  messageController.markAsRead
);

router.put(
  "/institute/message/:messageId/read",
  protect,
  setUserType("institute"),
  messageController.markAsRead
);

// Delete message
router.delete(
  "/student/message/:messageId",
  protect,
  setUserType("student"),
  messageController.deleteMessage
);

router.delete(
  "/institute/message/:messageId",
  protect,
  setUserType("institute"),
  messageController.deleteMessage
);

module.exports = router;
