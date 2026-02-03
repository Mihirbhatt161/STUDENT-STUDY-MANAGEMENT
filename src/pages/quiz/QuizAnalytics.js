import AppLayout from "../../layout/AppLayout";
import "../../styles/quiz.css";

export default function QuizAnalytics() {

  const stats = {
    attempted: 34,
    correct: 27,
    accuracy: 79,
    avgTime: "42 sec"
  };

  return (
    <AppLayout>

      <div className="page-card">
        <h2>Quiz Performance</h2>

        <div className="analytics-grid">

          <div className="stat-box">
            <h3>{stats.attempted}</h3>
            <p>Attempts</p>
          </div>

          <div className="stat-box">
            <h3>{stats.correct}</h3>
            <p>Correct Answers</p>
          </div>

          <div className="stat-box">
            <h3>{stats.accuracy}%</h3>
            <p>Accuracy</p>
          </div>

          <div className="stat-box">
            <h3>{stats.avgTime}</h3>
            <p>Avg Time</p>
          </div>

        </div>
      </div>

    </AppLayout>
  );
}
