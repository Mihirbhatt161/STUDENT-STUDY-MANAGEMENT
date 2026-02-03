import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import AppLayout from "../layout/AppLayout";
import "../styles/subjects.css";
import { streams } from "../data/streams";   // TEMP SOURCE — replace later

export default function SubjectList() {

  const { streamId } = useParams();
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]);

  // Load subjects for selected stream
  useEffect(() => {
    const stream = streams.find(s => s.id === streamId);
    setSubjects(stream ? stream.subjects : []);
  }, [streamId]);

  return (
    <AppLayout>

      <div className="page-card">
        <h2>Select a Subject</h2>

        <div className="subject-folder-grid">

          {subjects.map(sub => (
            <div
              key={sub.id}
              className="folder-card"
              onClick={() => navigate(`/subject/${sub.subjectId ||sub.id}`)}
            >

              {/* Folder Tab */}
              <div className="folder-tab"></div>

              {/* Body */}
              <div className="folder-body">

                <div className="folder-top-row">
                  <h3 className="folder-title">{sub.title}</h3>
                  <span className="folder-settings">⚙️</span>
                </div>

                <p className="folder-subtext">Notes & Files</p>

                <div className="folder-footer">
                  <span className="folder-count">📁 1 File</span>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>

    </AppLayout>
  );
}
