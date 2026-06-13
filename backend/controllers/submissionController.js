const mongoose = require("mongoose");
const Submission = require("../models/Submission");
const TestPaper = require("../models/TestPaper");

const populateSubmission = [
  { path: "student", select: "name email" },
  { path: "testPaper", select: "title domain questions createdBy" },
];

exports.submitTest = async (req, res) => {
  const { testPaperId } = req.body;
  if (!mongoose.isValidObjectId(testPaperId) || !Array.isArray(req.body.answers)) {
    return res.status(400).json({ message: "Invalid submission payload." });
  }

  const test = await TestPaper.findById(testPaperId);
  if (!test) return res.status(404).json({ message: "Assessment not found." });

  const answerMap = new Map(
    req.body.answers.map((answer) => [
      String(answer.questionId),
      String(answer.answerText || "").trim(),
    ]),
  );
  const answers = test.questions.map((question) => ({
    questionId: question._id,
    answerText: answerMap.get(String(question._id)) || "",
  }));

  if (answers.some((answer) => !answer.answerText)) {
    return res.status(400).json({ message: "Answer every question before submitting." });
  }

  try {
    const submission = await Submission.create({
      student: req.user.id,
      testPaper: test._id,
      answers,
    });
    return res.status(201).json({
      message: "Assessment submitted successfully.",
      submissionId: submission._id,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "You have already submitted this assessment." });
    }
    return res.status(500).json({ message: "Submission failed." });
  }
};

exports.getStudentResults = async (req, res) => {
  const results = await Submission.find({
    student: req.user.id,
    status: "Published",
  })
    .populate("testPaper", "title domain questions")
    .sort({ createdAt: -1 });
  return res.json(results);
};

exports.getStudentSubmissionIds = async (req, res) => {
  const submissions = await Submission.find({ student: req.user.id }).select("testPaper status");
  return res.json(submissions);
};

exports.getAllSubmissions = async (req, res) => {
  const tests = await TestPaper.find({ createdBy: req.user.id }).select("_id");
  const testIds = tests.map((test) => test._id);
  const submissions = await Submission.find({ testPaper: { $in: testIds } })
    .populate(populateSubmission)
    .sort({ createdAt: -1 });
  return res.json(submissions);
};

exports.publishResult = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid submission id." });
  }

  const submission = await Submission.findById(req.params.id).populate("testPaper");
  if (!submission || String(submission.testPaper?.createdBy) !== req.user.id) {
    return res.status(404).json({ message: "Submission not found or not owned by you." });
  }
  if (submission.status !== "Graded") {
    return res.status(400).json({ message: "Run grading before publishing this result." });
  }

  submission.status = "Published";
  await submission.save();
  await submission.populate(populateSubmission);
  return res.json({ message: "Result published to the student.", submission });
};
