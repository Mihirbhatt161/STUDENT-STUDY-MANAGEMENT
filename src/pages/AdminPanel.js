import AppLayout from "../layout/AppLayout";
import { useState } from "react";
import axios from "axios";

export default function AdminPanel() {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);

  const upload = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", title);
    if (file) data.append("file", file);

    await axios.post("/api/materials", data, {
      headers: { "Content-Type": "multipart/form-data" }
    });

    alert("Material uploaded");
    setTitle("");
    setFile(null);
  };

  return (
    <AppLayout>
      <div className="page-card">
        <h2>Admin Upload Center</h2>
        <p>Upload study materials & quizzes</p>

        <form onSubmit={upload}>
          <input
            placeholder="Material Title"
            className="auth-input"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />

          <input
            type="file"
            className="auth-input"
            onChange={e => setFile(e.target.files[0])}
            accept=".pdf,.doc,.docx,.jpg,.png"
            required
          />

          <button className="btn-link" type="submit">
            Upload Material
          </button>
        </form>
      </div>
    </AppLayout>
  );
}
