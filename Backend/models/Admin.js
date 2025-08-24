// models/Admin.js
const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    profilePicture: String,

    students: [
      {
        studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
        action: { type: String, enum: ["viewed", "edited", "deleted"] },
        actionDate: Date,
      },
    ],

    institutes: [
      {
        instituteId: { type: mongoose.Schema.Types.ObjectId, ref: "Institute" },
        action: { type: String, enum: ["created", "edited", "deleted"] },
        actionDate: Date,
      },
    ],

    supportTickets: [
      {
        userType: { type: String, enum: ["student", "institute"] },
        userId: { type: mongoose.Schema.Types.ObjectId, required: true },
        issue: { type: String, required: true },
        status: { type: String, enum: ["open", "closed"], default: "open" },
        messages: [
          {
            fromAdmin: Boolean,
            message: String,
            date: Date,
          },
        ],
        createdAt: { type: Date, default: Date.now },
        updatedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Admin", adminSchema);
