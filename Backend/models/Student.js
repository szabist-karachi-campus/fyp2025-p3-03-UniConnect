// models/Student.js
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    address: String,
    phoneNumber: String,
    profilePicture: String,
    city: String,

    favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: "Institute" }],
    admissionForm: {
      personalInformation: {
        fullName: String,
        dateOfBirth: Date,
        gender: String,
        nationality: String,
        address: String,
        phoneNumber: String,
        email: String,
        passportNumber: String,
      },
      academicBackground: [
        {
          schoolName: String,
          degree: String,
          gpa: Number,
          graduationYear: Number,
        },
      ],
      programOfInterest: {
        degreeLevel: String,
        major: String,
        startDate: String,
        campus: String,
        studyMode: String, // Full-time or Part-time
      },
      attachments: [
        {
          fileName: String,
          filePath: String,
        },
      ],
      // financialInformation: {
      //   scholarshipApplied: Boolean,
      //   financialSupportDocuments: [String],
      //   sponsorDetails: String,
      //   bankStatements: [String],
      // },
      // supportingDocuments: [String],
      // additionalInformation: String,
      // declaration: {
      //   agreedToTerms: Boolean,
      //   signature: String,
      //   date: Date,
      // },
    },

    applications: [
      {
        instituteId: { type: mongoose.Schema.Types.ObjectId, ref: "Institute" },
        selectedProgram: String, // Program name the student applied for
        status: {
          type: String,
          enum: ["pending", "accepted", "rejected", "comments"],
          default: "pending",
        },
        comments: String,
        submissionDate: Date,
        applicationForm: Object,
      },
    ],

    inbox: [
      {
        from: { type: mongoose.Schema.Types.ObjectId, ref: "Institute" },
        message: String,
        date: Date,
        responseTo: { type: mongoose.Schema.Types.ObjectId, ref: "Message" },
      },
    ],

    supportTickets: [
      {
        ticketId: { type: mongoose.Schema.Types.ObjectId, required: true },
        userType: {
          type: String,
          enum: ["student", "institute", "admin"],
          default: "student",
          required: true,
        },
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          // refPath: "userType",
          required: true,
        },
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
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
