import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import AppLayout from "../../layout/AppLayout";

export default function QuizList() {

  const { streamId, subjectId } = useParams();
  const [quizzes, setQuizzes] = useState([]);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState(""); 

  useEffect(() => {

    const loadQuizzes = async () => {
      try {
        setLoading(true);
        setMsg("");

        const res = await axios.get(
          `http://localhost:5000/api/quiz/${streamId}/${subjectId}`
        );

        setQuizzes(res.data);
      }
      catch (err) {
        console.error("Quiz fetch failed:", err);

        if (err.response?.status === 404) {
          setMsg("No quizzes available for this subject yet.");
        } else {
          setMsg("Failed to load quizzes. Please try again.");
        }
      }
      finally {
        setLoading(false);
      }
    };

    if (streamId && subjectId) loadQuizzes();

  }, [streamId, subjectId]);

  // ----- UI STATES -----
  if (loading) return (
    <AppLayout><p>Loading quizzes…</p></AppLayout>
  );

  return (
    <AppLayout>

      <h2>Available Quizzes</h2>

{quizzes.length === 0 && <p>No quizzes found</p>}

{quizzes.map(q => (
  <div key={q._id} className="quiz-card">
    <h3>{q.topic}</h3>
    <p>{q.questions.length} Questions</p>
    <p>Difficulty: {q.difficulty}</p>

    <button onClick={() => navigate(`/quiz/start/${q._id}`)}>
      Start Quiz
    </button>
  </div>
))}
    </AppLayout>
  );
}
