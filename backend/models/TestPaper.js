// const mongoose = require("mongoose");

// const testPaperSchema = new mongoose.Schema(
//   {
//     title: { type: String, required: true },
//     domain: {
//       type: String,
//       enum: ["Coding", "Math", "Speech", "Writing", "Aptitude", "Verbal"],
//       required: true,
//     },
//     createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
//     questions: [
//       {
//         questionText: { type: String, required: true },
//         type: { type: String, default: "subjective" }, // code, subjective, or mcq
//         maxMarks: { type: Number, default: 10 },
//         idealAnswer: String,
//       },
//     ],
//   },
//   { timestamps: true },
// );

// module.exports = mongoose.model("TestPaper", testPaperSchema);

const mongoose = require("mongoose");

const testPaperSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    domain: {
      type: String,
      // ✅ ADDED: "Aptitude" and "MCQs" to the enum list
      enum: ["Coding", "Mathematics", "Speech", "Writing", "Aptitude", "MCQs"],
      required: true,
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    questions: [
      {
        questionText: { type: String, required: true },
        type: { type: String, default: "subjective" }, // "code", "subjective", or "mcq"
        maxMarks: { type: Number, default: 10 },
        idealAnswer: String,
        // ✅ ADDED: Explicit support for option arrays in the schema
        options: [{ type: String }],
      },
    ],
  },
  { timestamps: true },
);

module.exports = mongoose.model("TestPaper", testPaperSchema);
