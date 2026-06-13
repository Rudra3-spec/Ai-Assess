const mongoose = require("mongoose");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const Submission = require("../models/Submission");

const getModel = (modelName) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  return genAI.getGenerativeModel({
    model: modelName,
    generationConfig: { responseMimeType: "application/json" },
  });
};

const sleep = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

const isTransientGeminiError = (error) => {
  const status = Number(error?.status || error?.response?.status);
  const message = String(error?.message || "").toLowerCase();
  return (
    [429, 500, 503, 504].includes(status) ||
    /\b(429|500|503|504)\b|high demand|overload|unavailable|deadline/.test(message)
  );
};

const getModelNames = () => {
  const configured = [
    process.env.GEMINI_MODEL || "gemini-2.5-flash",
    process.env.GEMINI_FALLBACK_MODEL || "gemini-2.5-flash-lite",
  ];
  return [...new Set(configured.map((name) => name.trim()).filter(Boolean))];
};

const generateWithFallback = async (content) => {
  let lastError;

  for (const modelName of getModelNames()) {
    const model = getModel(modelName);

    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        return await model.generateContent(content);
      } catch (error) {
        lastError = error;
        if (!isTransientGeminiError(error)) throw error;

        console.warn(
          `Gemini ${modelName} attempt ${attempt + 1} unavailable: ${error.message}`,
        );
        if (attempt === 0) await sleep(1200);
      }
    }
  }

  const unavailableError = new Error(
    "AI generation is temporarily busy. Please wait a minute and try again.",
  );
  unavailableError.status = 503;
  unavailableError.cause = lastError;
  throw unavailableError;
};

const publicAiError = (error, fallback) => {
  const status = Number(error?.status || error?.response?.status);
  const message = String(error?.message || "");

  if (status === 429 || /\b429\b|quota|rate limit/i.test(message)) {
    return {
      status: 429,
      message: "The AI request limit has been reached. Please try again later.",
    };
  }
  if (status === 403 || /api key|permission/i.test(message)) {
    return {
      status: 502,
      message: "AI service authentication failed. Ask an administrator to check the API key.",
    };
  }
  if (isTransientGeminiError(error) || status === 503) {
    return {
      status: 503,
      message: "AI generation is temporarily busy. Please wait a minute and try again.",
    };
  }
  return { status: 502, message: fallback };
};

const parseJson = (text) => {
  try {
    return JSON.parse(text);
  } catch (error) {
    const match = text.match(/[\[{][\s\S]*[\]}]/);
    if (!match) throw new Error("AI returned an invalid response.");
    return JSON.parse(match[0]);
  }
};

const clampScore = (value, maxMarks) => {
  const score = Number(value);
  if (!Number.isFinite(score)) return 0;
  return Math.round(Math.min(Math.max(score, 0), maxMarks) * 10) / 10;
};

exports.evaluateSubmission = async (req, res) => {
  if (!mongoose.isValidObjectId(req.body.submissionId)) {
    return res.status(400).json({ message: "Invalid submission id." });
  }

  const submission = await Submission.findById(req.body.submissionId)
    .populate("testPaper")
    .populate("student", "name email");
  if (!submission || String(submission.testPaper?.createdBy) !== req.user.id) {
    return res.status(404).json({ message: "Submission not found or not owned by you." });
  }

  try {
    const questionMap = new Map(
      submission.testPaper.questions.map((question) => [String(question._id), question]),
    );
    const evaluatedAnswers = [];
    let totalScore = 0;

    for (const answer of submission.answers) {
      const question = questionMap.get(String(answer.questionId));
      if (!question) continue;

      let feedback;
      if (question.type === "mcq") {
        const correct = answer.answerText === question.idealAnswer;
        feedback = {
          score: correct ? question.maxMarks : 0,
          strongPoint: correct ? "Selected the correct option." : "Completed the question.",
          weakPoint: correct ? "No major issue identified." : "The selected option is incorrect.",
          suggestion: correct
            ? "Keep applying the same reasoning."
            : `Review this concept. The correct answer is: ${question.idealAnswer}`,
        };
      } else {
        const prompt = [
          `You are grading a ${submission.testPaper.domain} assessment.`,
          "Evaluate meaning and reasoning fairly, even when syntax or wording is imperfect.",
          `Question: ${question.questionText}`,
          `Reference answer or rubric: ${question.idealAnswer || "Use expert judgment."}`,
          `Student answer: ${answer.answerText}`,
          `Maximum marks: ${question.maxMarks}`,
          "Return JSON only with keys: score, strongPoint, weakPoint, suggestion.",
          "Keep each feedback field concise, specific, and constructive.",
        ].join("\n");
        const result = await generateWithFallback(prompt);
        feedback = parseJson(result.response.text());
      }

      const marksObtained = clampScore(feedback.score, question.maxMarks);
      totalScore += marksObtained;
      evaluatedAnswers.push({
        questionId: question._id,
        answerText: answer.answerText,
        marksObtained,
        strongPoint: String(feedback.strongPoint || "A valid attempt was made."),
        weakPoint: String(feedback.weakPoint || "More detail would improve the answer."),
        suggestion: String(feedback.suggestion || "Review the core concept and try again."),
      });
    }

    submission.answers = evaluatedAnswers;
    submission.totalScore = Math.round(totalScore * 10) / 10;
    submission.status = "Graded";
    await submission.save();

    return res.json({
      message: "AI evaluation completed.",
      totalScore: submission.totalScore,
      submission,
    });
  } catch (error) {
    console.error("AI evaluation failed:", error.message);
    const publicError = publicAiError(error, "AI evaluation failed.");
    return res.status(publicError.status).json({ message: publicError.message });
  }
};

exports.generateAssessment = async (req, res) => {
  const { fileData, mimeType = "application/pdf", fileName = "syllabus.pdf" } = req.body;
  const questionCount = Math.min(Math.max(Number(req.body.questionCount) || 8, 3), 20);

  if (!fileData || !/^[A-Za-z0-9+/=]+$/.test(fileData)) {
    return res.status(400).json({ message: "Upload a valid PDF document." });
  }
  if (mimeType !== "application/pdf") {
    return res.status(400).json({ message: "Only PDF syllabus files are supported." });
  }

  try {
    const prompt = [
      `Create an assessment blueprint with exactly ${questionCount} questions grounded only in the uploaded syllabus.`,
      "Use a balanced mix of code, subjective, and mcq questions when the source supports them.",
      "For every question return: questionText, type, maxMarks, idealAnswer, options.",
      "Allowed type values: code, subjective, mcq, speech.",
      "MCQ questions must have exactly four options and idealAnswer must exactly match one option.",
      "Other question types must use an empty options array.",
      'Return JSON only: {"title":"...","domain":"Coding|Mathematics|Speech|Writing|Aptitude|MCQs","questions":[...]}',
    ].join("\n");

    const result = await generateWithFallback([
      prompt,
      { inlineData: { data: fileData, mimeType } },
    ]);
    const blueprint = parseJson(result.response.text());

    if (!Array.isArray(blueprint.questions) || blueprint.questions.length === 0) {
      throw new Error("The document did not produce a usable question set.");
    }

    return res.json({
      title: String(blueprint.title || fileName.replace(/\.pdf$/i, "")),
      domain: String(blueprint.domain || "Writing"),
      questions: blueprint.questions.slice(0, questionCount),
    });
  } catch (error) {
    console.error("Assessment generation failed:", error.message);
    const publicError = publicAiError(error, "Assessment generation failed.");
    return res.status(publicError.status).json({ message: publicError.message });
  }
};
