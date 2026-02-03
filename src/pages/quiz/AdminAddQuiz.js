import { useState } from "react";
import axios from "axios";
import AppLayout from "../../layout/AppLayout";

export default function AdminAddQuiz() {

  const [quiz, setQuiz] = useState({
    streamId: "",
    subjectId: "",
    topic: "",
    difficulty: "Easy",
    questions: [
      { question:"", options:["","","",""], answer:0, explanation:"" }
    ]
  });

  const addQuestion = () => {
    setQuiz({
      ...quiz,
      questions:[...quiz.questions,
        { question:"", options:["","","",""], answer:0, explanation:"" }
      ]
    });
  };

  const saveQuiz = async () => {
    await axios.post("/api/quiz", quiz);
    alert("Quiz saved to MongoDB");
  };

  return (
    <AppLayout>

      <h2>Create Quiz</h2>

      <input placeholder="Stream ID"
        value={quiz.streamId}
        onChange={e=>setQuiz({...quiz,streamId:e.target.value})} />

      <input placeholder="Subject ID"
        value={quiz.subjectId}
        onChange={e=>setQuiz({...quiz,subjectId:e.target.value})} />

      <input placeholder="Topic"
        value={quiz.topic}
        onChange={e=>setQuiz({...quiz,topic:e.target.value})} />

      {quiz.questions.map((q,i)=>(
        <div key={i} style={{border:"1px solid #ddd",padding:10,marginTop:10}}>
          <input
            placeholder="Question"
            value={q.question}
            onChange={e=>{
              const copy=[...quiz.questions];
              copy[i].question=e.target.value;
              setQuiz({...quiz,questions:copy});
            }}
          />

          {q.options.map((o,j)=>(
            <input key={j}
              placeholder={`Option ${j+1}`}
              value={o}
              onChange={e=>{
                const copy=[...quiz.questions];
                copy[i].options[j]=e.target.value;
                setQuiz({...quiz,questions:copy});
              }}
            />
          ))}

          <input
            placeholder="Correct Option Index (0-3)"
            type="number"
            value={q.answer}
            onChange={e=>{
              const copy=[...quiz.questions];
              copy[i].answer=e.target.value;
              setQuiz({...quiz,questions:copy});
            }}
          />

          <textarea
            placeholder="Explanation"
            value={q.explanation}
            onChange={e=>{
              const copy=[...quiz.questions];
              copy[i].explanation=e.target.value;
              setQuiz({...quiz,questions:copy});
            }}
          />
        </div>
      ))}

      <button onClick={addQuestion}>+ Add Question</button>
      <button onClick={saveQuiz}>Save Quiz</button>

    </AppLayout>
  );
}
