// messageController.js
const Message = require("../models/Message");
const Student = require("../models/Student");
const Institute = require("../models/Institute");

// Get all messages for a user (inbox and sent)
exports.getMessages = async (req, res) => {
  try {
    const userId = req.user._id;
    const userType = req.userType; // 'student' or 'institute'

    // Find all messages where user is sender or recipient
    // and not deleted by this user
    const messages = await Message.find({
      $or: [
        { "sender.userId": userId, "sender.userType": userType },
        { "recipient.userId": userId, "recipient.userType": userType },
      ],
      deletedBy: {
        $not: {
          $elemMatch: {
            userId: userId,
            userType: userType,
          },
        },
      },
    }).sort({ createdAt: -1 });

    // Get IDs of all users in messages
    const studentIds = new Set();
    const instituteIds = new Set();

    messages.forEach((msg) => {
      if (msg.sender.userType === "student") studentIds.add(msg.sender.userId);
      if (msg.sender.userType === "institute")
        instituteIds.add(msg.sender.userId);
      if (msg.recipient.userType === "student")
        studentIds.add(msg.recipient.userId);
      if (msg.recipient.userType === "institute")
        instituteIds.add(msg.recipient.userId);
    });

    // Fetch user data
    const students = await Student.find({
      _id: { $in: Array.from(studentIds) },
    }).select("_id name email profilePicture");

    const institutes = await Institute.find({
      _id: { $in: Array.from(instituteIds) },
    }).select("_id name email profile.info.profilePicture");

    // Create lookup maps
    const userMap = {};
    students.forEach((student) => {
      userMap[`student_${student._id}`] = {
        id: student._id,
        name: student.name,
        email: student.email,
        profilePicture: student.profilePicture,
        type: "student",
      };
    });

    institutes.forEach((institute) => {
      userMap[`institute_${institute._id}`] = {
        id: institute._id,
        name: institute.name,
        email: institute.email,
        profilePicture: institute.profile?.info?.profilePicture,
        type: "institute",
      };
    });

    // Format messages
    const formattedMessages = messages.map((msg) => {
      const senderKey = `${msg.sender.userType}_${msg.sender.userId}`;
      const recipientKey = `${msg.recipient.userType}_${msg.recipient.userId}`;

      return {
        id: msg._id,
        sender: userMap[senderKey] || {
          id: msg.sender.userId,
          name: "Unknown User",
          type: msg.sender.userType,
        },
        recipient: userMap[recipientKey] || {
          id: msg.recipient.userId,
          name: "Unknown User",
          type: msg.recipient.userType,
        },
        message: msg.message,
        timestamp: msg.createdAt,
        isRead: msg.isRead,
        responseTo: msg.responseTo,
        isSentByMe:
          msg.sender.userId.toString() === userId.toString() &&
          msg.sender.userType === userType,
      };
    });

    res.status(200).json({
      success: true,
      count: formattedMessages.length,
      data: formattedMessages,
    });
  } catch (error) {
    console.error("Error fetching messages:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching messages",
      error: error.message,
    });
  }
};

// Reply to a message
exports.replyToMessage = async (req, res) => {
  try {
    const messageId = req.params.messageId; // Get the original message ID
    const { message, subject } = req.body; // Get the reply message content
    // console.log(req);
    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Message content is required for a reply",
      });
    }

    // Find the original message
    const originalMessage = await Message.findById(messageId);

    if (!originalMessage) {
      return res.status(404).json({
        success: false,
        message: "Original message not found",
      });
    }

    // Create a new message as a reply
    const newMessage = new Message({
      sender: {
        userId: req.user._id,
        userType: req.userType,
      },
      recipient: {
        userId: originalMessage.sender.userId,
        userType: originalMessage.sender.userType,
      },
      message,
      subject: subject || `Re: ${originalMessage.subject}`, // You can set the subject to "Re:" if not provided
      responseTo: originalMessage._id, // Mark the original message ID as the responseTo
    });

    await newMessage.save();

    res.status(201).json({
      success: true,
      message: "Reply sent successfully",
      data: newMessage,
    });
  } catch (error) {
    console.error("Error replying to message:", error);
    res.status(500).json({
      success: false,
      message: "Error replying to message",
      error: error.message,
    });
  }
};

// Send a new message
// Send a new message
exports.sendMessage = async (req, res) => {
  try {
    const {
      recipientEmail,
      instituteEmail, // from student to institute
      studentEmail, // from institute to student
      message,
      subject,
      responseTo,
    } = req.body;

    const senderId = req.user._id;
    const senderType = req.userType; // 'student' or 'institute'

    // Unified email field selection
    const actualRecipientEmail =
      recipientEmail || instituteEmail || studentEmail;

    if (!actualRecipientEmail || !message) {
      return res.status(400).json({
        success: false,
        message: "Recipient email and message are required",
      });
    }

    // Determine recipient type and fetch recipient
    let recipient;
    let recipientType;

    if (senderType === "student") {
      recipient = await Institute.findOne({ email: actualRecipientEmail });
      recipientType = "institute";
    } else if (senderType === "institute") {
      recipient = await Student.findOne({ email: actualRecipientEmail });
      recipientType = "student";
    } else {
      return res.status(400).json({
        success: false,
        message: "Unsupported sender type",
      });
    }

    if (!recipient) {
      return res.status(404).json({
        success: false,
        message: `Recipient with email ${actualRecipientEmail} not found`,
      });
    }

    // Create new message
    const newMessage = new Message({
      sender: {
        userId: senderId,
        userType: senderType,
      },
      recipient: {
        userId: recipient._id,
        userType: recipientType,
      },
      message,
      subject,
      responseTo,
    });

    await newMessage.save();

    res.status(201).json({
      success: true,
      message: "Message sent successfully",
      data: newMessage,
    });
  } catch (error) {
    console.error("Error sending message:", error);
    res.status(500).json({
      success: false,
      message: "Error sending message",
      error: error.message,
    });
  }
};

// Mark message as read
exports.markAsRead = async (req, res) => {
  try {
    const messageId = req.params.messageId;
    const userId = req.user._id;
    const userType = req.userType;

    const message = await Message.findOne({
      _id: messageId,
      "recipient.userId": userId,
      "recipient.userType": userType,
    });

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    message.isRead = true;
    await message.save();

    res.status(200).json({
      success: true,
      message: "Message marked as read",
    });
  } catch (error) {
    console.error("Error marking message as read:", error);
    res.status(500).json({
      success: false,
      message: "Error updating message",
      error: error.message,
    });
  }
};

// Delete message (soft delete)
exports.deleteMessage = async (req, res) => {
  try {
    const messageId = req.params.messageId;
    const userId = req.user._id;
    const userType = req.userType;

    const message = await Message.findById(messageId);

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }
    console.log(message.sender.userId.toString());
    console.log(userId.toString());
    // Check if user is sender or recipient
    const isSender =
      message.sender.userId.toString() === userId.toString() &&
      message.sender.userType === userType;
    const isRecipient =
      message.recipient.userId.toString() === userId.toString() &&
      message.recipient.userType === userType;

    if (!isSender && !isRecipient) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this message",
      });
    }

    // Add user to deletedBy if not already there
    const alreadyDeleted = message.deletedBy.some(
      (user) =>
        user.userId.toString() === userId.toString() &&
        user.userType === userType
    );

    if (!alreadyDeleted) {
      message.deletedBy.push({
        userId,
        userType,
      });
      await message.save();
    }

    res.status(200).json({
      success: true,
      message: "Message deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting message:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting message",
      error: error.message,
    });
  }
};
