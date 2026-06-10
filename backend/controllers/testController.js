const TestPaper = require("../models/TestPaper");
const Submission = require("../models/Submission"); // REQUIRED: Fixes the 500 error

// Create a new Test Paper
exports.createTest = async (req, res) => {
  try {
    const { title, domain, questions } = req.body;

    const newTest = await TestPaper.create({
      title,
      domain,
      questions,
      createdBy: req.user.id, // From protect middleware
    });

    res.status(201).json(newTest);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create test",
      error: error.message,
    });
  }
};

// Get all tests (for students to browse)
exports.getAllTests = async (req, res) => {
  try {
    const tests = await TestPaper.find().populate("createdBy", "name");
    res.json(tests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get a single test by ID
exports.getTestById = async (req, res) => {
  try {
    const test = await TestPaper.findById(req.params.id);
    if (!test) return res.status(404).json({ message: "Test not found" });
    res.json(test);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a test and its submissions
exports.deleteTest = async (req, res) => {
  try {
    const testId = req.params.id;

    // Find the test first
    const test = await TestPaper.findById(testId);

    if (!test) {
      return res.status(404).json({ message: "Test not found" });
    }

    // 1. Delete all student submissions associated with this test
    // This prevents database clutter
    await Submission.deleteMany({ testPaper: testId });

    // 2. Delete the test paper itself
    await TestPaper.findByIdAndDelete(testId);

    res.json({
      message: "Test and all related submissions deleted successfully",
    });
  } catch (error) {
    // Printing the error to your terminal helps you debug faster
    console.error("Delete Test Error:", error);
    res.status(500).json({
      message: "Server Error: Could not delete test",
      error: error.message,
    });
  }
};
