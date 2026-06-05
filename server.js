const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: "*", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/documents", require("./routes/documents"));

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "✅ DocuTrack API is running! (No database needed)",
    storage: "JSON Files",
    timestamp: new Date(),
  });
});

// 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Internal Server Error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("=========================================");
  console.log(`🚀 DocuTrack Server running on http://localhost:${PORT}`);
  console.log("💾 Storage: Local JSON files (no database needed!)");
  console.log("📁 Data saved in: backend/data/");
  console.log("=========================================");

  // Start email reminder cron job
  const { startReminderScheduler } = require("./controllers/reminderScheduler");
  startReminderScheduler();
});