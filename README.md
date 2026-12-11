# AI Learn — Personalized Learning Platform

A full-stack learning platform built with HTML, CSS, JavaScript, Node.js/Express, MongoDB Atlas and Google Gemini.

## Features
- User registration, login and JWT-based sessions
- AI Tutor: explanations tailored to beginner, intermediate or advanced learners
- Quiz Studio: Gemini-generated multiple-choice quizzes, scoring and saved results
- Study Planner: AI-generated day-by-day plans
- Progress dashboard and activity history stored in MongoDB
- Responsive layout for desktop and mobile

## Requirements
- Node.js 20.19.0 or newer
- MongoDB Atlas account (or a local MongoDB instance)
- Gemini API key from Google AI Studio

## Setup
1. Extract the ZIP and open the `ai-learn` folder in VS Code.
2. Open a terminal in that folder and run `npm install`.
3. Copy `.env.example` to a new file named `.env`.
   - Windows PowerShell: `Copy-Item .env.example .env`
   - macOS/Linux: `cp .env.example .env`
4. Edit `.env` and set `MONGODB_URI`, `DB_NAME`, `JWT_SECRET`, and `GEMINI_API_KEY`.
5. In MongoDB Atlas, allow your development IP in Network Access and create a database user. Keep the database password and API key private.
6. Start the server with `npm start`.
7. Open **http://localhost:5000** in your browser and create an account.

## Environment variables
- `PORT`: server port (default 5000)
- `MONGODB_URI`: MongoDB connection string
- `DB_NAME`: database name (default `ai_learn`)
- `JWT_SECRET`: long random secret used to sign login tokens
- `GEMINI_API_KEY`: API key from Google AI Studio
- `GEMINI_MODEL`: Gemini model name (default `gemini-2.5-flash`)

## Project structure
```text
ai-learn/
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── server/
│   ├── index.js
│   ├── db.js
│   ├── auth.js
│   └── gemini.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## API overview
- `POST /api/auth/register` — create account
- `POST /api/auth/login` — sign in
- `GET /api/me` — current account (JWT required)
- `POST /api/ai/explain` — generate a topic explanation
- `POST /api/ai/quiz` — generate quiz questions
- `POST /api/ai/quiz/submit` — save quiz score
- `POST /api/ai/plan` — generate a study plan
- `GET /api/progress` — retrieve activity and progress
- `GET /api/health` — server health check

## Notes
The app requires your own MongoDB URI and Gemini API key. AI requests are sent from the backend so the Gemini key is not exposed in browser JavaScript. The first run has not been connected to your private accounts; verify the credentials in `.env` before using the AI features.
