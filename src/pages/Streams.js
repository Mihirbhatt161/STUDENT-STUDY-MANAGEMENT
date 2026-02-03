import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "../layout/AppLayout";
import { streams } from "../data/streams";
import "../styles/cards.css";
import "../styles/streams.css";

export default function Streams() {

  const navigate = useNavigate();

  return (
    <AppLayout>

      <div className="streams-wrapper">
        <h2>Select a Stream</h2>

        <div className="stream-grid">
          {streams.map(stream => (
            <div
              key={stream.id}
              className="stream-card"
              onClick={() => navigate(`/subjects/${stream.id}`)}
            >
              <div className="stream-icon">
                {stream.id === "cse" ? "💻" :
                 stream.id === "it" ? "⚡" : "📘"}
              </div>

              <h3>{stream.name}</h3>
              <p className="stream-meta">
                {stream.subjects.length} Subjects
              </p>
            </div>
          ))}
        </div>
      </div>

    </AppLayout>
  );
}
