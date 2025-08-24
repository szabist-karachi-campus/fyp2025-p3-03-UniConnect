// controllers/adminController.js
const Admin = require("../models/Admin");
const Student = require("../models/Student");
const Institute = require("../models/Institute");
const mongoose = require("mongoose");

// Close a support ticket
exports.closeTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;

    if (!ticketId) {
      return res.status(400).json({ message: "Ticket ID is required" });
    }

    const admin = await Admin.findById(req.user.id);

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    let ticket;
    let userModel;

    // Check for student ticket
    const student = await Student.findOne({
      "supportTickets.ticketId": ticketId,
    });

    if (student) {
      ticket = student.supportTickets.find(
        (t) => t.ticketId && t.ticketId.toString() === ticketId
      );
      userModel = student;
    } else {
      // Check for institute ticket
      const institute = await Institute.findOne({
        "supportTickets.ticketId": ticketId,
      });
      if (institute) {
        ticket = institute.supportTickets.find(
          (t) => t.ticketId && t.ticketId.toString() === ticketId
        );
        userModel = institute;
      }
    }

    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found in records" });
    }

    // Close the ticket in the user model (Student or Institute)
    ticket.status = "closed";
    ticket.updatedAt = new Date();
    await userModel.save();

    // Update the ticket in the Admin model
    let adminTicket = admin.supportTickets.find(
      (t) => t.ticketId && t.ticketId.toString() === ticketId
    );

    if (!adminTicket) {
      console.log(
        `Ticket not found in admin's supportTickets array. Adding it now.`
      );
      adminTicket = {
        ticketId: ticket.ticketId,
        userType: userModel instanceof Student ? "student" : "institute",
        userId: userModel._id,
        issue: ticket.issue,
        status: "closed",
        messages: ticket.messages,
        createdAt: ticket.createdAt,
        updatedAt: new Date(),
      };
      if (userModel instanceof Student) {
        adminTicket.studentName = userModel.name;
        adminTicket.studentEmail = userModel.email;
      } else {
        adminTicket.instituteName = userModel.name;
        adminTicket.instituteEmail = userModel.email;
      }
      admin.supportTickets.push(adminTicket);
    } else {
      adminTicket.status = "closed";
      adminTicket.updatedAt = new Date();
    }

    await admin.save();

    console.log(`Ticket ${ticketId} closed successfully`);

    res.status(200).json({
      message: "Support ticket closed successfully",
      ticket: adminTicket,
    });
  } catch (error) {
    console.error("Error in closeTicket:", error);
    res.status(500).json({
      message: "Error closing support ticket",
      error: error.message,
    });
  }
};
// Reply to a support ticket
exports.replyToTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const { message } = req.body;

    if (!ticketId) {
      return res.status(400).json({ message: "Ticket ID is required" });
    }

    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    const admin = await Admin.findById(req.user.id);

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    // Create the new message
    const newMessage = {
      fromAdmin: true,
      message,
      date: new Date(),
    };

    // Find the ticket in the Student model
    let student = await Student.findOne({
      "supportTickets.ticketId": ticketId,
    });

    let institute = null;
    let ticket = null;
    let userType = "";

    if (student) {
      ticket = student.supportTickets.find(
        (t) => t.ticketId && t.ticketId.toString() === ticketId
      );
      userType = "student";
    } else {
      // If not found in Student model, check Institute model
      institute = await Institute.findOne({
        "supportTickets.ticketId": ticketId,
      });
      if (institute) {
        ticket = institute.supportTickets.find(
          (t) => t.ticketId && t.ticketId.toString() === ticketId
        );
        userType = "institute";
      }
    }

    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    // Update the ticket in the appropriate model
    ticket.messages.push(newMessage);
    ticket.status = "open";
    ticket.updatedAt = new Date();

    if (userType === "student") {
      await student.save();
    } else {
      await institute.save();
    }

    // Update the ticket in the Admin model
    let adminTicket = admin.supportTickets.find(
      (t) => t.ticketId && t.ticketId.toString() === ticketId
    );

    if (!adminTicket) {
      adminTicket = {
        ticketId: new mongoose.Types.ObjectId(ticketId),
        userType: userType,
        userId: userType === "student" ? student._id : institute._id,
        studentName: userType === "student" ? student.name : undefined,
        studentEmail: userType === "student" ? student.email : undefined,
        instituteName: userType === "institute" ? institute.name : undefined,
        instituteEmail: userType === "institute" ? institute.email : undefined,
        issue: ticket.issue,
        status: "open",
        messages: [...ticket.messages],
        createdAt: ticket.createdAt,
        updatedAt: new Date(),
      };
      admin.supportTickets.push(adminTicket);
    } else {
      adminTicket.messages.push(newMessage);
      adminTicket.status = "open";
      adminTicket.updatedAt = new Date();
    }

    await admin.save();

    res.status(200).json({
      message: "Reply added successfully",
      ticket: adminTicket,
    });
  } catch (error) {
    console.error("Error in replyToTicket:", error);
    res.status(500).json({
      message: "Error replying to support ticket",
      error: error.message,
    });
  }
};

// Get all support tickets
exports.getAllTickets = async (req, res) => {
  let allTickets = [];
  // Fetch all tickets from students
  const students = await Student.find({
    "supportTickets.0": { $exists: true },
  });
  allTickets = students.flatMap((student) =>
    student.supportTickets.map((ticket) => ({
      ticketId: ticket.ticketId,
      userType: ticket.userType,
      userId: ticket.userId,
      issue: ticket.issue,
      status: ticket.status,
      messages: ticket.messages,
      createdAt: ticket.createdAt,
      updatedAt: ticket.updatedAt,
    }))
  );

  // Fetch all tickets from institutes
  const institutes = await Institute.find({
    "supportTickets.0": { $exists: true },
  });
  const instituteTickets = institutes.flatMap((institute) =>
    institute.supportTickets.map((ticket) => ({
      ticketId: ticket.ticketId,
      userType: ticket.userType,
      userId: ticket.userId,
      instituteName: institute.name,
      instituteEmail: institute.email,
      issue: ticket.issue,
      status: ticket.status,
      messages: ticket.messages,
      createdAt: ticket.createdAt,
      updatedAt: ticket.updatedAt,
    }))
  );
  allTickets = [...allTickets, ...instituteTickets];
  res.json(allTickets);
};

// Create a new support ticket (admin creating on behalf of a student)
exports.createSupportTicket = async (req, res) => {
  try {
    const { userId, userType, issue } = req.body;
    const admin = await Admin.findById(req.user.id);

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    const newTicket = {
      ticketId: new mongoose.Types.ObjectId(),
      userType,
      userId,
      issue,
      status: "open",
      messages: [],
    };

    admin.supportTickets.push(newTicket);
    await admin.save();

    // Create the ticket in the Student model as well
    if (userType === "student") {
      const student = await Student.findById(userId);
      if (student) {
        student.supportTickets.push({
          _id: newTicket.ticketId,
          issue,
          status: "open",
          messages: [],
        });
        await student.save();
      }
    }

    res.status(201).json({
      message: "Support ticket created successfully",
      ticket: newTicket,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating support ticket", error: error.message });
  }
};

exports.getAdminDashboard = async (req, res) => {
  try {
    // Get total number of institutes
    const totalInstitutes = await Institute.countDocuments();

    // Get total number of students
    const totalStudents = await Student.countDocuments();

    // Get total number of pending applications
    const pendingApplications = await Institute.aggregate([
      { $unwind: "$applications" },
      { $match: { "applications.status": "pending" } },
      { $count: "total" },
    ]);

    // Get top 3 institutes (based on number of applications)
    const top3Institutes = await Institute.aggregate([
      {
        $project: {
          name: 1,
          city: "$profile.info.city",
          programsOffered: { $size: "$profile.programs" },
          applicationCount: { $size: "$applications" },
        },
      },
      { $sort: { applicationCount: -1 } },
      { $limit: 3 },
    ]);

    // Get top 3 institutes with most student applications
    const top3InstitutesByApplications = await Institute.aggregate([
      { $project: { name: 1, applications: 1, programs: "$profile.programs" } },
      { $unwind: "$applications" },
      {
        $group: {
          _id: "$_id",
          name: { $first: "$name" },
          totalApplications: { $sum: 1 },
          acceptedApplications: {
            $sum: {
              $cond: [{ $eq: ["$applications.status", "accepted"] }, 1, 0],
            },
          },
          rejectedApplications: {
            $sum: {
              $cond: [{ $eq: ["$applications.status", "rejected"] }, 1, 0],
            },
          },
          programs: { $first: "$programs" },
        },
      },
      { $sort: { totalApplications: -1 } },
      { $limit: 3 },
      {
        $project: {
          name: 1,
          totalApplications: 1,
          acceptedApplications: 1,
          rejectedApplications: 1,
          programsOffered: { $size: "$programs" },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalInstitutes,
        totalStudents,
        pendingApplications: pendingApplications[0]?.total || 0,
        top3Institutes,
        top3InstitutesByApplications,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
