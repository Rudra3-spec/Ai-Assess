const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

// Import Routes
const authRoutes = require("./routes/authRoutes");

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes Integration
app.use("/api/auth", authRoutes);
app.use("/api/tests", require("./routes/testRoutes"));
app.use("/api/submissions", require("./routes/submissionRoutes"));
app.use("/api/ai", require("./routes/aiRoutes"));

// Database Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => {
    console.error("❌ DB Connection Error:");
    console.error(err.message);
    process.exit(1); // Stop the server if DB connection fails
  });

// Basic Health Check Route
app.get("/", (req, res) => res.send("🚀 AI Assessment API is running..."));

// Error Handling Middleware (Optional but recommended)
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
