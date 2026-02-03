import { useState } from "react";
import axios from "axios";
import AppLayout from "../layout/AppLayout";

export default function AdminArticleEditor() {

  const [subjectId, setSubjectId] = useState("");
  const [title, setTitle] = useState("");

  const [sections, setSections] = useState([
    { type: "text", heading: "", text: "", points: [], imageUrl: "", caption: "" }
  ]);

  const update = (i, field, value) => {
    const copy = [...sections];
    copy[i][field] = value;
    setSections(copy);
  };

  const addSection = () =>
    setSections([
      ...sections,
      { type: "text", heading: "", text: "", points: [], imageUrl: "", caption: "" }
    ]);

  const removeSection = (i) =>
    setSections(sections.filter((_, idx) => idx !== i));

  const saveArticle = async () => {
    try {
      await axios.post("http://localhost:5000/api/articles", {
        subjectId,
        title,
        content: sections
      });

      alert("Article saved to MongoDB successfully");
    } catch (err) {
      console.error(err);
      alert("Error saving article");
    }
  };

  return (
    <AppLayout>

      <div style={{ maxWidth: "900px", margin: "auto" }}>
        <h2>Admin — Create / Edit Article</h2>

        <input
          placeholder="Subject ID (example: dsa, java, cn)"
          value={subjectId}
          onChange={e => setSubjectId(e.target.value)}
          style={{ width:"100%", padding:10, marginTop:10 }}
        />

        <input
          placeholder="Article Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={{ width:"100%", padding:10, marginTop:10 }}
        />

        <h3 style={{ marginTop: 20 }}>Article Sections</h3>

        {sections.map((sec, i) => (
          <div
            key={i}
            style={{
              border:"1px solid #ddd",
              padding:12,
              borderRadius:10,
              marginTop:10,
              background:"#fafafa"
            }}
          >

            {/* Section Type Selector */}
            <select
              value={sec.type}
              onChange={e => update(i,"type",e.target.value)}
            >
              <option value="text">Paragraph Section</option>
              <option value="list">Bullet List</option>
              <option value="image">Image Section</option>
            </select>

            {/* TEXT SECTION */}
            {sec.type === "text" && (
              <>
                <input
                  placeholder="Section Heading"
                  value={sec.heading}
                  onChange={e => update(i,"heading",e.target.value)}
                  style={{ width:"100%", padding:8, marginTop:8 }}
                />

                <textarea
                  placeholder="Paragraph Text"
                  value={sec.text}
                  onChange={e => update(i,"text",e.target.value)}
                  style={{ width:"100%", padding:8, marginTop:8, minHeight:90 }}
                />
              </>
            )}

            {/* LIST SECTION */}
            {sec.type === "list" && (
              <>
                <input
                  placeholder="List Title"
                  value={sec.heading}
                  onChange={e => update(i,"heading",e.target.value)}
                  style={{ width:"100%", padding:8, marginTop:8 }}
                />

                <textarea
                  placeholder="Enter bullet points (1 per line)"
                  value={sec.points.join("\n")}
                  onChange={e => update(i,"points",e.target.value.split("\n"))}
                  style={{ width:"100%", padding:8, marginTop:8, minHeight:90 }}
                />
              </>
            )}

            {/* IMAGE SECTION */}
            {sec.type === "image" && (
              <>
                <input
                  placeholder="Image URL"
                  value={sec.imageUrl}
                  onChange={e => update(i,"imageUrl",e.target.value)}
                  style={{ width:"100%", padding:8, marginTop:8 }}
                />

                <input
                  placeholder="Caption"
                  value={sec.caption}
                  onChange={e => update(i,"caption",e.target.value)}
                  style={{ width:"100%", padding:8, marginTop:8 }}
                />
              </>
            )}

            <button
              onClick={() => removeSection(i)}
              style={{
                marginTop:10,
                background:"#ef4444",
                color:"white",
                border:"none",
                padding:"6px 10px",
                borderRadius:6,
                cursor:"pointer"
              }}
            >
              Delete Section
            </button>

          </div>
        ))}

        <button
          onClick={addSection}
          style={{
            marginTop:12,
            background:"#2563eb",
            color:"white",
            border:"none",
            padding:"10px 14px",
            borderRadius:8,
            cursor:"pointer"
          }}
        >
          + Add Section
        </button>

        <button
          onClick={saveArticle}
          style={{
            marginLeft:10,
            marginTop:12,
            background:"#22c55e",
            color:"white",
            border:"none",
            padding:"10px 14px",
            borderRadius:8,
            cursor:"pointer"
          }}
        >
          Save Article
        </button>

      </div>
    </AppLayout>
  );
}
