const cron = require("node-cron");
const { sendDeadlineReminders } = require("./scheduledTasks");

// Schedule tasks to be run
const initScheduler = () => {
  // Run the deadline reminder check every day at 9:00 AM
  cron.schedule("0 9 * * *", async () => {
    console.log("Running scheduled task: Application deadline reminders");
    await sendDeadlineReminders();
  });

  console.log("Scheduler initialized");
};

module.exports = { initScheduler };
