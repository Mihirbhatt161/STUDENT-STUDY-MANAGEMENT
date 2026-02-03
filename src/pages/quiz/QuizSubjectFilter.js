import { useParams, useNavigate } from "react-router-dom";
import { streams } from "../../data/streams";
import AppLayout from "../../layout/AppLayout";

export default function QuizSubjectFilter() {

  const { streamId } = useParams();
  const navigate = useNavigate();

  const stream = streams.find(s => s.id === streamId);

  if (!stream)
    return <AppLayout><p>Stream not found</p></AppLayout>;

  return (
    <AppLayout>

      <div className="page-card">
        <h2>{stream.name} — Select Subject</h2>

        <div className="subject-filter-grid">

          {stream.subjects.map(sub => (
            <div
              key={sub.id}
              className="quiz-subject-card"
              onClick={() => navigate(`/quiz/${streamId}/${sub.id}`)}
            >
              <h3>{sub.title}</h3>
              <p>Start Quiz →</p>
            </div>
          ))}

        </div>
      </div>

    </AppLayout>
  );
}
