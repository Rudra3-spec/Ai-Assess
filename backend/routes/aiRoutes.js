const express = require("express");
const router = express.Router();
const { evaluateSubmission } = require("../controllers/aiController");
const { protect, teacherOnly } = require("../middleware/authMiddleware");

router.post("/evaluate", protect, teacherOnly, evaluateSubmission);

module.exports = router;
