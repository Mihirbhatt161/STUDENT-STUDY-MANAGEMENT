import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import AppLayout from "../layout/AppLayout";

export default function Quiz() {
  const { id } = useParams(); // subjectId
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(null);

  useEffect(() => {
    axios.get(`/api/quiz/${id}`).then(res => {
      setQuiz(res.data);
      setAnswers(new Array(res.data.questions.length).fill(null));
    });
  }, [id]);

  const submit = async () => {
    const token = localStorage.getItem("token");

    const res = await axios.post(
      "/api/quiz/submit",
      { quizId: quiz._id, answers },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setScore(`${res.data.score} / ${res.data.total}`);
  };

  return (
    <AppLayout>
      <div className="page-card">
        {!quiz ? (
          <p>Loading quiz...</p>
        ) : (
          <>
            <h2>Quiz</h2>

            {quiz.questions.map((q, i) => (
              <div key={i} className="page-card">
                <strong>{q.question}</strong>

                {q.options.map((opt, idx) => (
                  <label key={idx} style={{ display: "block" }}>
                    <input
                      type="radio"
                      name={`q${i}`}
                      onChange={() => {
                        const copy = [...answers];
                        copy[i] = idx;
                        setAnswers(copy);
                      }}
                    />
                    {opt}
                  </label>
                ))}
              </div>
            ))}

            <button className="btn-link" onClick={submit}>Submit Quiz</button>

            {score && <h3>Your Score: {score}</h3>}
          </>
        )}
      </div>
    </AppLayout>
  );
}
