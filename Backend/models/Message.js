// models/Message.js
const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    sender: {
      userId: { type: mongoose.Schema.Types.ObjectId, required: true },
      userType: {
        type: String,
        enum: ["student", "institute", "admin"],
        required: true,
      },
    },
    recipient: {
      userId: { type: mongoose.Schema.Types.ObjectId, required: true },
      userType: {
        type: String,
        enum: ["student", "institute", "admin"],
        required: true,
      },
    },
    message: { type: String, required: true },
    subject: String,
    isRead: { type: Boolean, default: false },
    responseTo: { type: mongoose.Schema.Types.ObjectId, ref: "Message" },
    attachments: [
      {
        fileName: String,
        filePath: String,
        fileType: String,
        fileSize: Number,
      },
    ],
    deletedBy: [
      {
        userId: { type: mongoose.Schema.Types.ObjectId },
        userType: {
          type: String,
          enum: ["student", "institute", "admin"],
        },
      },
    ],
  },
  { timestamps: true }
);

// Create indexes for efficient queries
messageSchema.index({ "sender.userId": 1, "sender.userType": 1 });
messageSchema.index({ "recipient.userId": 1, "recipient.userType": 1 });
messageSchema.index({ responseTo: 1 });

module.exports = mongoose.model("Message", messageSchema);
