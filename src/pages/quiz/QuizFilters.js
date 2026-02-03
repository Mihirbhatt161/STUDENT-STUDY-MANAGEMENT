import { useState } from "react";
import "../../styles/quiz.css";

export default function QuizFilters({ filters, setFilters }) {

  const toggle = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: prev[key] === value ? null : value
    }));
  };
  const resetFilters = () => {
    setFilters({
      status: null,
      difficulty: null,
      topics: []
    });
  };

  return (
    <aside className="quiz-filter-sidebar">

      <div className="filter-header">
        <h2>Filters</h2>
        <button className="reset-btn" onClick={resetFilters}>Reset</button>
      </div>

      <h3>STATUS</h3>
      <label>
        <input
          type="checkbox"
          checked={filters.status === "solved"}
          onChange={() => toggle("status","solved")}
        /> Solved
      </label>

      <label>
        <input
          type="checkbox"
          checked={filters.status === "unsolved"}
          onChange={() => toggle("status","unsolved")}
        /> Unsolved
      </label>

      <hr />

      <h3>DIFFICULTY</h3>
      {["Easy","Medium","Hard"].map(d=>(
        <label key={d}>
          <input
            type="radio"
            name="difficulty"
            checked={filters.difficulty === d}
            onChange={() => toggle("difficulty",d)}
          /> {d}
        </label>
      ))}

      <hr />

      <h3>TOPICS</h3>
      {["Arrays","DP","Graphs","OOPS"].map(t=>(
        <label key={t}>
          <input
            type="checkbox"
            checked={filters.topics.includes(t)}
            onChange={()=>{
              setFilters(prev=>({
                ...prev,
                topics: prev.topics.includes(t)
                  ? prev.topics.filter(x=>x!==t)
                  : [...prev.topics,t]
              }));
            }}
          /> {t}
        </label>
      ))}

    </aside>
  );
}
