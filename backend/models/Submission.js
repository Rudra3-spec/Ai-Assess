const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    testPaper: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "TestPaper",
      required: true,
    },
    answers: [
      {
        questionId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "TestPaper.questions",
        },
        answerText: {
          type: String,
          required: true,
        },
        strongPoint: {
          type: String,
          default: "",
        },
        weakPoint: {
          type: String,
          default: "",
        },
        suggestion: {
          type: String,
          default: "",
        },
        marksObtained: {
          type: Number,
          default: 0,
        },
      },
    ],
    totalScore: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["Pending", "Published"],
      default: "Pending",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Submission", submissionSchema);
