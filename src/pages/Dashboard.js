import axios from "axios";
import { useEffect, useState } from "react";
import AppLayout from "../layout/AppLayout";
import "../styles/cards.css";

export default function Dashboard() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    const load = async () => {
      const token = localStorage.getItem("token");

      const res = await axios.get("/api/results/my", {
        headers: { Authorization: `Bearer ${token}` }
      });

      setResults(res.data);
    };

    load();
  }, []);

  return (
    <AppLayout>
      <div className="page-card">
        <h2>User Dashboard</h2>
        <p>Your quiz attempts & performance history</p>

        {results.length === 0 ? (
          <p>No quiz attempts yet.</p>
        ) : (
          <table border="1" cellPadding="8">
            <thead>
              <tr>
                <th>Quiz</th>
                <th>Score</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {results.map(r => (
                <tr key={r._id}>
                  <td>{r.quizId?.subjectId}</td>
                  <td>{r.score} / {r.total}</td>
                  <td>{new Date(r.submittedAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AppLayout>
  );
}
