const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    testPaper: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "TestPaper",
      required: true,
      index: true,
    },
    answers: [
      {
        questionId: { type: mongoose.Schema.Types.ObjectId, required: true },
        answerText: { type: String, required: true, trim: true },
        strongPoint: { type: String, default: "" },
        weakPoint: { type: String, default: "" },
        suggestion: { type: String, default: "" },
        marksObtained: { type: Number, default: 0, min: 0 },
      },
    ],
    totalScore: { type: Number, default: 0, min: 0 },
    status: {
      type: String,
      enum: ["Pending", "Graded", "Published"],
      default: "Pending",
      index: true,
    },
  },
  { timestamps: true },
);

submissionSchema.index({ student: 1, testPaper: 1 }, { unique: true });

module.exports = mongoose.model("Submission", submissionSchema);
