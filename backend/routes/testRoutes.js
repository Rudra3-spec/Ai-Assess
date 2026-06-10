const express = require("express");
const router = express.Router();
const {
  createTest,
  getAllTests,
  getTestById,
  deleteTest, // Added this import
} = require("../controllers/testController");
const { protect, teacherOnly } = require("../middleware/authMiddleware");

// --- Routes for /api/tests ---
router
  .route("/")
  .post(protect, teacherOnly, createTest) // Only teachers can create
  .get(protect, getAllTests); // All logged-in users can see list

// --- Routes for /api/tests/:id ---
router
  .route("/:id")
  .get(protect, getTestById) // Get specific test details
  .delete(protect, teacherOnly, deleteTest); // NEW: Only teachers can delete

module.exports = router;
