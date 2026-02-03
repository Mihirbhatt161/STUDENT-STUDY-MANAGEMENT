📚 Study Platform – Full Stack MERN Project

A complete full-stack learning platform where students can download study materials, read subject notes, take quizzes, and track their performance — built using React, Node.js, Express, and MongoDB.

🚀 Project Overview

The Study Platform is an online educational portal designed for:

Multiple academic streams

Subject-wise materials

Admin-managed blogs and quizzes

Self-evaluation dashboards

Secure authentication

This project follows a production-scale MERN architecture with role-based access and modular structure.

🛠 Tech Stack
Frontend

React.js

React Router

Axios

CSS (custom styling)

Backend

Node.js

Express.js

MongoDB (Atlas)

Mongoose

JWT Authentication

Multer (file uploads)

✨ Features
🔐 Authentication

User registration and login

JWT-based authentication

Role-based access (Admin / Student)

📘 Learning Modules

Streams → Subjects → Articles

Subject notes displayed as blogs

Downloadable study materials

📝 Quiz System

Admin can create quizzes

Subject-wise quizzes

Difficulty filters

Quiz results stored in DB

Performance tracking

👨‍💻 Admin Panel

Upload articles and materials

Manage quizzes

View user data

📊 Dashboard

Quiz history

Performance analytics

📂 Project Structure

study-platform/
│
├── backend/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── src/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── layout/
│   ├── pages/
│   │   ├── quiz/
│   │   ├── AdminArticleEditor.js
│   │   ├── Streams.js
│   │   ├── Subject.js
│   │   └── Dashboard.js
│   ├── styles/
│   ├── App.js
│   └── index.js
│
└── README.md

study-platform/
│
├── backend/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── src/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── layout/
│   ├── pages/
│   │   ├── quiz/
│   │   ├── AdminArticleEditor.js
│   │   ├── Streams.js
│   │   ├── Subject.js
│   │   └── Dashboard.js
│   ├── styles/
│   ├── App.js
│   └── index.js
│
└── README.md
🗄 Database Collections

users

streams

subjects

materials

articles

quizzes

quizresults

⚙️ Setup Instructions
1️⃣ Clone Repository

git clone <repository-url>
cd study-platform

2️⃣ Backend Setup
cd backend
npm install


Create .env file inside backend folder:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000


Run backend:

npm run dev

3️⃣ Frontend Setup
cd ..
npm install
npm start

🌐 API Endpoints
Authentication
POST /api/auth/register
POST /api/auth/login

Articles
POST /api/articles
GET  /api/articles/:subjectId

Quizzes
POST /api/quiz
GET  /api/quiz/:streamId/:subjectId
GET  /api/quiz/item/:id

Results
POST /api/results
GET  /api/results/my

🧩 Future Enhancements

Google OAuth login

Leaderboard system

Time-based quizzes

Discussion forum

Notes editor with rich text

Mobile responsiveness improvements

📌 Usage Workflow

Admin logs in → uploads articles & quizzes

Student signs up → selects stream

Reads subject notes

Attempts quizzes

Tracks progress in dashboard

🧑‍💻 Author

Help By Mihir
A project focused on making education accessible and structured for students.

📜 License

This project is open-source and free to use for educational purposes.

🙌 Thank You!

If you like this project, feel free to ⭐ the repository and contribute!
