const cors = require("cors");
const dotenv = require("dotenv");
const express = require("express");
const mongoose = require("mongoose");

dotenv.config();

const requiredEnvironment = ["MONGO_URI", "JWT_SECRET"];
const missingEnvironment = requiredEnvironment.filter((key) => !process.env[key]);
if (missingEnvironment.length) {
  throw new Error(`Missing environment variables: ${missingEnvironment.join(", ")}`);
}

const app = express();
const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());

app.disable("x-powered-by");
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "15mb" }));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 });
});
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/tests", require("./routes/testRoutes"));
app.use("/api/submissions", require("./routes/submissionRoutes"));
app.use("/api/ai", require("./routes/aiRoutes"));

app.use((req, res) => res.status(404).json({ message: "Route not found." }));
app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.status || 500).json({
    message: error.message || "Unexpected server error.",
  });
});

const PORT = Number(process.env.PORT) || 5000;

console.log("Connecting to MongoDB...");
mongoose
  .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 })
  .then(() => {
    console.log("MongoDB connected.");
    app.listen(PORT, () =>
      console.log(`AI Assessment API listening on http://localhost:${PORT}`),
    );
  })
  .catch((error) => {
    console.error("Database connection failed:", error.message);
    console.error(
      "Check MONGO_URI, Atlas Network Access/IP allowlist, database credentials, and internet access.",
    );
    process.exit(1);
  });
