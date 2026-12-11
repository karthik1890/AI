# 🚀 AI Learn – AI-Powered Personalized Learning Platform

AI Learn is an intelligent, AI-powered learning platform designed to make education smarter, easier, and more personalized. It helps students understand complex topics, practice through interactive quizzes, and organize their learning journey with AI-generated study plans.

The platform uses Google Gemini AI to provide personalized explanations, generate quizzes, and create structured study plans based on individual learning goals.

## 🌟 Features

- **AI Topic Explanation:** Get simple and easy-to-understand explanations for any topic.
- **AI Quiz Generator:** Automatically generate multiple-choice questions based on topics and difficulty levels.
- **Personalized Study Planner:** Create customized study schedules based on learning goals and available study hours.
- **User Authentication:** Secure registration and login functionality using JWT authentication.
- **Password Security:** Password hashing using bcrypt.
- **Learning Progress Tracking:** Track learning activities, quiz scores, and average performance.
- **User Dashboard:** Access personalized learning information and progress.
- **Responsive Interface:** Designed to provide a smooth experience across different devices.

## 🛠️ Tech Stack

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- MongoDB Node.js Driver

### Artificial Intelligence
- Google Gemini AI
- Google GenAI SDK

### Authentication & Security
- JSON Web Tokens (JWT)
- bcryptjs
- CORS
- dotenv

### Deployment
- Render
- GitHub

## 📂 Project Structure

```text
AI-Learn/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server/
│   ├── index.js
│   ├── db.js
│   ├── auth.js
│   └── gemini.js
│
├── .env
├── .gitignore
├── package.json
└── README.md
```
## 📸 Screenshots

Explore the AI Learn platform through the screenshots below.

### 🏠 Home Page
<img width="2842" height="1526" alt="Screenshot 2026-12-11 202227" src="https://github.com/user-attachments/assets/3202921b-2131-49be-b837-750e735c3125" />

### 📊 Dashboard
<img width="2848" height="1536" alt="Screenshot 2026-12-11 202450" src="https://github.com/user-attachments/assets/4b0bfab5-53b6-4672-861b-3d771b6c5117" />


### 🤖 AI Topic Explanation
<img width="2834" height="1528" alt="Screenshot 2026-12-11 202318" src="https://github.com/user-attachments/assets/9f031e65-220b-4875-9209-e9c127be6c75" />


### 📝 AI Quiz Generator
<img width="2850" height="1538" alt="Screenshot 2026-12-11 202359" src="https://github.com/user-attachments/assets/01be877c-1f74-40d5-b30d-feda8afd5a3f" />


### 📅 Personalized Study Planner
<img width="2846" height="1530" alt="Screenshot 2026-12-11 202431" src="https://github.com/user-attachments/assets/fc6e873d-f337-4ba3-9f6e-fbeb6260a974" />


### 🔐 Login and Registration
<img width="2846" height="1532" alt="Screenshot 2026-12-11 202058" src="https://github.com/user-attachments/assets/38f108d5-9f18-4136-bd2d-ddf4502000f6" />


*Note: The public folder structure above is illustrative. Adjust it to match your actual files.*

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/karthik1890/AI.git
```

### 2. Navigate to the Project

```bash
cd AI
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholder values with your actual credentials.

**Important:** Never upload your `.env` file or expose your API keys, database credentials, or JWT secret on GitHub.

### 5. Start the Application

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

Open your browser and visit:

```text
http://localhost:5000
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/me` | Retrieve logged-in user details |
| GET | `/api/progress` | Retrieve learning progress |
| POST | `/api/ai/explain` | Generate AI topic explanations |
| POST | `/api/ai/quiz` | Generate AI quizzes |
| POST | `/api/ai/quiz/submit` | Submit quiz results |
| POST | `/api/ai/plan` | Generate personalized study plans |
| GET | `/api/health` | Check server health |

Protected endpoints require a valid JWT authentication token.

## 🧠 How AI Learn Works

1. Users create an account and log in.
2. Users select a topic they want to learn.
3. Gemini AI generates a simplified explanation.
4. Users generate quizzes to test their understanding.
5. AI creates personalized study plans based on their goals.
6. Learning activities and quiz performance are stored in MongoDB.
7. Users can monitor their learning progress.

## 🔐 Security Features

- Password hashing using bcryptjs.
- JWT-based user authentication.
- Environment variables for sensitive credentials.
- Protected API routes.
- MongoDB Atlas database integration.

## ☁️ Deployment

AI Learn can be deployed using Render.

1. Push the project to GitHub.
2. Create a new Web Service in Render.
3. Connect your GitHub repository.
4. Set the build command:

```bash
npm install
```

5. Set the start command:

```bash
npm start
```

6. Configure the required environment variables in Render.
7. Deploy the application.

## 🎯 Project Objective

The main objective of AI Learn is to combine artificial intelligence with education to create an accessible and personalized learning environment. It aims to reduce the difficulty of learning complex subjects by providing AI-generated explanations, interactive assessments, and customized study schedules.

## 🚀 Future Enhancements

- Voice-based AI learning assistant.
- AI-powered recommendations.
- Flashcards and spaced repetition.
- Learning analytics dashboard.
- Multiple language support.
- Achievement badges and gamification.
- Document and PDF-based learning.

## 👨‍💻 Developer

**Karthik Varma**

GitHub: [@karthik1890](https://github.com/karthik1890)

---

⭐ If you find AI Learn interesting, consider giving this repository a star!

**AI Learn – Learn Smarter. Learn Faster. Learn with AI.**
