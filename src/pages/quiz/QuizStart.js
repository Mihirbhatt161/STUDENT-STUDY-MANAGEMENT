import { useEffect, useState } from "react";
import AppLayout from "../../layout/AppLayout";
import "../../styles/quiz.css";

export default function QuizStart() {

  const [timeLeft, setTimeLeft] = useState(300);

  useEffect(() => {
    if (timeLeft <= 0) return submitQuiz();
    const t = setTimeout(()=>setTimeLeft(t=>t-1),1000);
    return ()=>clearTimeout(t);
  }, [timeLeft]);

  const submitQuiz = () => {
    alert("Time up! Quiz submitted automatically");
  };

  return (
    <AppLayout>

      <div className="quiz-timer">
        ⏳ {Math.floor(timeLeft/60)}:{(timeLeft%60).toString().padStart(2,"0")}
      </div>

      <h2>Quiz in Progress…</h2>

    </AppLayout>
  );
}
