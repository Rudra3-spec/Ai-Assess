const express = require("express");
const {
  evaluateSubmission,
  generateAssessment,
} = require("../controllers/aiController");
const { protect, teacherOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/evaluate", protect, teacherOnly, evaluateSubmission);
router.post("/generate-assessment", protect, teacherOnly, generateAssessment);

module.exports = router;
