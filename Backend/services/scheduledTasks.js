const nodemailer = require("nodemailer");
const Student = require("../models/Student");
const Institute = require("../models/Institute");
const mongoose = require("mongoose");

// Function to send deadline reminders
const sendDeadlineReminders = async () => {
  try {
    console.log("Starting deadline reminder check...");

    // Get current date
    const now = new Date();

    // Calculate date 2 days from now
    const twoDaysFromNow = new Date();
    twoDaysFromNow.setDate(now.getDate() + 2);

    // Set time to end of day for comparison
    twoDaysFromNow.setHours(23, 59, 59, 999);

    // Find all students with favorites
    const students = await Student.find({
      favorites: { $exists: true, $ne: [] },
    })
      .select("name email favorites")
      .lean();

    console.log(`Found ${students.length} students with favorites`);

    // For each student, check their favorite institutes
    for (const student of students) {
      // Get all favorite institutes with their deadlines
      const favoriteInstitutes = await Institute.find({
        _id: { $in: student.favorites },
        "profile.info.applicationDeadline": {
          $gte: now,
          $lte: twoDaysFromNow,
        },
      })
        .select("name profile.info.applicationDeadline")
        .lean();

      if (favoriteInstitutes.length > 0) {
        console.log(
          `Found ${favoriteInstitutes.length} institutes with approaching deadlines for student ${student.email}`
        );

        // Prepare email content
        const institutesList = favoriteInstitutes
          .map((institute) => {
            const deadline = new Date(
              institute.profile.info.applicationDeadline
            ).toLocaleDateString();
            return `- ${institute.name} (Deadline: ${deadline})`;
          })
          .join("\n");

        // Create a transporter using SMTP - USING THE SAME PATTERN AS FORGOT PASSWORD
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: process.env.SMTP_PORT,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        // Create email content
        const mailOptions = {
          from: process.env.EMAIL_FROM,
          to: student.email,
          subject: "Application Deadline Reminder - UniConnect",
          text: `Dear ${student.name},

We wanted to remind you that the application deadlines for the following institutes you've marked as favorites are approaching in 2 days:

${institutesList}

Don't miss your chance to apply! Log in to your UniConnect account to complete your applications.

Best regards,
The UniConnect Team`,
        };

        // Send the email
        await transporter.sendMail(mailOptions);
        console.log(`Reminder email sent to ${student.email}`);
      }
    }

    console.log("Deadline reminder check completed");
    return { success: true, message: "Deadline reminders sent successfully" };
  } catch (error) {
    console.error("Error sending deadline reminders:", error);
    return { success: false, error: error.message };
  }
};

module.exports = {
  sendDeadlineReminders,
};
