const mongoose = require("mongoose");
const Submission = require("../models/Submission");
const TestPaper = require("../models/TestPaper");

const allowedDomains = new Set([
  "Coding",
  "Mathematics",
  "Speech",
  "Writing",
  "Aptitude",
  "MCQs",
]);

const normalizeQuestions = (questions, domain) => {
  if (!Array.isArray(questions) || questions.length === 0 || questions.length > 50) {
    throw new Error("Add between 1 and 50 questions.");
  }

  return questions.map((question, index) => {
    const questionText = String(question.questionText || "").trim();
    const maxMarks = Number(question.maxMarks);
    const options = Array.isArray(question.options)
      ? question.options.map((option) => String(option).trim()).filter(Boolean)
      : [];
    const idealAnswer = String(question.idealAnswer || "").trim();
    const allowedTypes = new Set(["code", "subjective", "mcq", "speech"]);
    const inferredType =
      domain === "MCQs"
        ? "mcq"
        : domain === "Coding"
          ? "code"
          : domain === "Speech"
            ? "speech"
            : "subjective";
    const type = allowedTypes.has(question.type) ? question.type : inferredType;

    if (!questionText || !Number.isFinite(maxMarks) || maxMarks < 1 || maxMarks > 100) {
      throw new Error(`Question ${index + 1} is incomplete or has invalid marks.`);
    }
    if (type === "mcq" && (options.length < 2 || !options.includes(idealAnswer))) {
      throw new Error(`Question ${index + 1} needs at least two choices and a correct answer.`);
    }

    return {
      questionText,
      maxMarks,
      idealAnswer,
      options: type === "mcq" ? options : [],
      type,
    };
  });
};

exports.createTest = async (req, res) => {
  const title = String(req.body.title || "").trim();
  const domain = String(req.body.domain || "");

  if (!title || !allowedDomains.has(domain)) {
    return res.status(400).json({ message: "A title and valid assessment domain are required." });
  }

  try {
    const questions = normalizeQuestions(req.body.questions, domain);
    const test = await TestPaper.create({
      title,
      domain,
      questions,
      createdBy: req.user.id,
    });
    return res.status(201).json(test);
  } catch (error) {
    return res.status(400).json({ message: error.message || "Failed to create assessment." });
  }
};

exports.getAllTests = async (req, res) => {
  try {
    const query = req.user.role === "teacher" ? { createdBy: req.user.id } : {};
    const tests = await TestPaper.find(query)
      .populate("createdBy", "name")
      .sort({ createdAt: -1 });
    return res.json(tests);
  } catch (error) {
    return res.status(500).json({ message: "Could not load assessments." });
  }
};

exports.getTestById = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid assessment id." });
  }

  const test = await TestPaper.findById(req.params.id);
  if (!test) return res.status(404).json({ message: "Assessment not found." });
  if (req.user.role === "teacher" && String(test.createdBy) !== req.user.id) {
    return res.status(404).json({ message: "Assessment not found or not owned by you." });
  }

  const payload = test.toObject();
  if (req.user.role === "student") {
    payload.questions = payload.questions.map(({ idealAnswer, ...question }) => question);
  }
  return res.json(payload);
};

exports.deleteTest = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid assessment id." });
  }

  const test = await TestPaper.findOne({ _id: req.params.id, createdBy: req.user.id });
  if (!test) {
    return res.status(404).json({ message: "Assessment not found or not owned by you." });
  }

  await Promise.all([
    Submission.deleteMany({ testPaper: test._id }),
    TestPaper.deleteOne({ _id: test._id }),
  ]);
  return res.json({ message: "Assessment and related submissions deleted." });
};
