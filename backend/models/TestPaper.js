const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    questionText: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ["code", "subjective", "mcq", "speech"],
      default: "subjective",
    },
    maxMarks: { type: Number, required: true, min: 1, max: 100 },
    idealAnswer: { type: String, default: "", trim: true },
    options: [{ type: String, trim: true }],
  },
  { _id: true },
);

const testPaperSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    domain: {
      type: String,
      enum: ["Coding", "Mathematics", "Speech", "Writing", "Aptitude", "MCQs"],
      required: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    questions: {
      type: [questionSchema],
      validate: {
        validator: (questions) => questions.length > 0,
        message: "At least one question is required",
      },
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("TestPaper", testPaperSchema);
