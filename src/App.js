import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Streams from "./pages/Streams";
import Subject from "./pages/Subject";
import AdminPanel from "./pages/AdminPanel";
import PrivateRoute from "./components/PrivateRoute";
import SubjectList from "./pages/SubjectList";
import Quiz from "./pages/Quiz";
import Home from "./pages/Home";
import AdminArticleEditor from "./pages/AdminArticleEditor";
import AdminLogin from "./pages/AdminLogin";
import QuizHome from "./pages/quiz/QuizHome";
import QuizSubjectFilter from "./pages/quiz/QuizSubjectFilter";
import QuizList from "./pages/quiz/QuizList";
import QuizAnalytics from "./pages/quiz/QuizAnalytics";
import QuizStart from "./pages/quiz/QuizStart";
import AdminAddQuiz from "./pages/quiz/AdminAddQuiz";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />   {/* FIXED */}
        <Route path="/register" element={<Register />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin/add-quiz" element={<AdminAddQuiz />} />

        {/* Protected Routes */}
        <Route element={<PrivateRoute />}>

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/streams" element={<Streams />} />
          <Route path="/quiz" element={<QuizHome />} />
          <Route path="/quiz/:streamId" element={<QuizSubjectFilter />} />
        <Route path="/quiz/:streamId/:subjectId" element={<QuizList />} />
          <Route path="/subjects/:streamId" element={<SubjectList />} />
          <Route path="/quiz/analytics" element={<QuizAnalytics />} />
          <Route path="/quiz/start" element={<QuizStart />} />
         
          {/* KEEP ONLY THIS SUBJECT ROUTE */}
          <Route path="/subject/:subjectId" element={<Subject />} />

          <Route path="/quiz/:id" element={<Quiz />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/admin-article" element={<AdminArticleEditor />} />
          <Route path="/admin/add-quiz" element={<AdminAddQuiz />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}
