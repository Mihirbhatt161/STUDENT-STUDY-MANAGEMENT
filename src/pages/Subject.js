import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import AppLayout from "../layout/AppLayout";
import "../styles/article.css";

export default function Subject() {

  const { subjectId } = useParams();
  const [article, setArticle] = useState("loading");

  useEffect(() => {
    const load = async () => {
      try {
        console.log("🔎 Subject ID:", subjectId);

        const res = await axios.get(
          `http://localhost:5000/api/articles/${subjectId}`
        );

        console.log("🟢 API Result:", res.data);
        setArticle(res.data || null);
      }
      catch (err) {
        console.error("❌ Fetch Error:", err);
        setArticle(null);
      }
    };

    if (subjectId) load();
  }, [subjectId]);


  // UI STATES
  if (article === "loading")
    return <AppLayout><p>Loading article...</p></AppLayout>;

  if (!article)
    return <AppLayout><p>No article found</p></AppLayout>;

  return (
    <AppLayout>
      <div className="article-container">

        <h1 className="article-title">{article.title}</h1>

        {article.createdAt &&
          <p className="article-meta">
            Last Updated: {new Date(article.createdAt).toLocaleDateString()}
          </p>
        }

        {article.content?.map((sec, i) => (
          <div key={i} className="article-section">

            {/* Heading */}
            {sec.heading && <h2>{sec.heading}</h2>}

            {/* Paragraph text */}
            {sec.text && <p>{sec.text}</p>}

            {/* Bullet points */}
            {sec.points?.length > 0 && (
              <ul>
                {sec.points.map((p, j) => <li key={j}>{p}</li>)}
              </ul>
            )}

            {/* Optional image */}
            {sec.imageUrl && (
              <figure>
                <img src={sec.imageUrl} alt="" />
                {sec.caption && <figcaption>{sec.caption}</figcaption>}
              </figure>
            )}

          </div>
        ))}

      </div>
    </AppLayout>
  );
}
