# AI Assessment Platform

A MERN assessment platform for coding, speech, descriptive, and multiple-choice
tests. Teachers can create assessments manually or generate an editable
blueprint from a syllabus PDF with Gemini. Students complete tests in
domain-appropriate interfaces and receive published score reports with
strengths, weaknesses, and actionable suggestions.

## Features

- Teacher and student dashboards with role-based API authorization
- Monaco-powered coding responses and browser speech transcription
- Dynamic descriptive, coding, speech, and MCQ question types
- PDF-to-assessment generation using Gemini document input
- AI grading with bounded scores and structured feedback
- Explicit `Pending`, `Graded`, and `Published` result workflow
- One submission per student for each assessment
- Responsive dashboard and accessible loading, empty, and error states

## Local Setup

### Backend

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

Configure `MONGO_URI`, `JWT_SECRET`, and `GEMINI_API_KEY` in `backend/.env`.
The API runs on `http://localhost:5000` by default.

### Frontend

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

The frontend runs on `http://localhost:5173` by default. Set `VITE_API_URL` when
the backend is hosted elsewhere.

## Main Workflow

1. A teacher creates an account and publishes an assessment.
2. A student completes and submits it once.
3. The teacher runs AI evaluation and reviews the structured feedback.
4. The teacher publishes the result.
5. The student sees the score and per-question feedback in My Results.

## Notes

- PDF uploads are limited to 10 MB in the frontend.
- Keep `.env` files private. Only `.env.example` files should be committed.
- AI grading should remain teacher-reviewed for high-stakes assessments.
