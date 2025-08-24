// models/Institute.js
const mongoose = require("mongoose");

const instituteSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    profile: {
      info: {
        address: String,
        phoneNumber: String,
        profilePicture: String,
        city: String,
        link: String,
        applicationDeadline: Date,
      },
      programs: [
        {
          programName: String,
          description: String,
          fees: Number,
          eligibilityCriteria: String,
          financialAidAvailable: Boolean,
        },
      ],

      scholarships: [
        {
          name: String,
          description: String,
          eligibilityCriteria: String,
          scholarshipDeadline: Date,
        },
      ],
    },

    inbox: [
      {
        from: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
        message: String,
        date: Date,
        responseTo: { type: mongoose.Schema.Types.ObjectId, ref: "Message" }, // Tracks replies
      },
    ],

    applications: [
      {
        studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
        selectedProgram: String, // Program name the student applied for
        status: {
          type: String,
          enum: ["pending", "accepted", "rejected", "comments"],
          default: "pending",
        },
        comments: String,
        applicationForm: Object, // Stores student's application form data
        reviewDate: Date,
      },
    ],

    supportTickets: [
      {
        ticketId: { type: mongoose.Schema.Types.ObjectId, required: true },
        userType: {
          type: String,
          enum: ["institute"],
          default: "institute",
          required: true,
        },
        userId: { type: mongoose.Schema.Types.ObjectId, required: true },
        issue: { type: String, required: true },
        status: { type: String, enum: ["open", "closed"], default: "open" },
        messages: [
          {
            fromAdmin: { type: Boolean, required: true },
            message: { type: String, required: true },
            date: { type: Date, default: Date.now },
          },
        ],
        createdAt: { type: Date, default: Date.now },
        updatedAt: { type: Date, default: Date.now },
      },
    ],

    // profileAnalytics: {
    //   totalViews: Number,
    //   totalApplications: Number,
    // },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Institute", instituteSchema);
