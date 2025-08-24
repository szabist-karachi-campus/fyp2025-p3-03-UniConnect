const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/database");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const studentRoutes = require("./routes/studentRoutes");
const instituteRoutes = require("./routes/instituteRoutes");
const messageRoutes = require("./routes/messageRoutes");
const { initScheduler } = require("./services/scheduler");
const cors = require("cors");

const { sendDeadlineReminders } = require("./services/scheduledTasks");

dotenv.config();

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

// Initialize the scheduler
initScheduler();
// sendDeadlineReminders()
//   .then((result) => console.log("Result:", result))
//   .catch((error) => console.error("Error:", error));
// Routes
app.use("/", authRoutes);
app.use("/messages", messageRoutes);
app.use("/admin", adminRoutes);
app.use("/student", studentRoutes);
app.use("/institute", instituteRoutes);
app.use("/uploads", express.static("uploads"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
