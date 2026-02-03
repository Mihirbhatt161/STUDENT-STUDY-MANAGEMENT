import AppLayout from "../../layout/AppLayout";
import { streams } from "../../data/streams";
import { useNavigate } from "react-router-dom";
import "../../styles/quiz.css";

export default function QuizHome() {

  const navigate = useNavigate();

  return (
    <AppLayout>
      <div className="page-card">
        <h2>Select a Stream for Quiz</h2>

        <div className="quiz-stream-grid">
          {streams.map(s => (
            <div
              key={s.id}
              className="quiz-stream-card"
              onClick={() => navigate(`/quiz/${s.id}`)}
            >
              <h3>{s.name}</h3>
              <p>{s.subjects.length} Subjects</p>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
