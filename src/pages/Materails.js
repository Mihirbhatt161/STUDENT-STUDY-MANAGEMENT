import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import AppLayout from "../layout/AppLayout";

export default function Materials() {
  const { id } = useParams(); // subjectId
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get(`/api/materials/${id}`).then(res => setItems(res.data));
  }, [id]);

  return (
    <AppLayout>
      <div className="page-card">
        <h2>Study Materials</h2>

        {items.length === 0 ? (
          <p>No materials available.</p>
        ) : (
          <ul>
            {items.map(m => (
              <li key={m._id}>
                {m.title} —
                <a href={m.fileUrl} target="_blank" rel="noreferrer"> Preview </a> |
                <a href={m.fileUrl} download> Download </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AppLayout>
  );
}
