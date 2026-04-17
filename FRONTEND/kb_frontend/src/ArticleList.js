
import { useEffect, useState } from "react";
import API from "./api";

function ArticleList({ setSelectedArticle, page }) {
  const [articles, setArticles] = useState([]);

  const fetchArticles = async () => {
    const res = await API.get("articles/");
    setArticles(res.data);
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const deleteArticle = async (id) => {
    await API.delete(`articles/${id}/`);
    fetchArticles();
  };

  const togglePublish = async (id) => {
    await API.patch(`articles/${id}/toggle_publish/`);
    fetchArticles();
  };

  const filtered =
    page === "published"
      ? articles.filter(a => a.is_published)
      : articles;

  return (
    <div>
      <h2>
        {page === "published" ? "Published Articles" : "All Articles"}
      </h2>

      {filtered.map(a => (
        <div key={a.id} className="article-card">
          <h3>{a.title}</h3>
          <p>{a.content}</p>

          <p>{a.is_published ? "🟢 Published" : "⚪ Draft"}</p>

          {/* Only show edit/delete in All Articles */}
          {page !== "published" && (
            <>
              <button
                className="btn-primary"
                onClick={() => setSelectedArticle(a)}
              >
                Edit
              </button>

              <button
                className="btn-delete"
                onClick={() => deleteArticle(a.id)}
              >
                Delete
              </button>
            </>
          )}

          <button
            className="btn-toggle"
            onClick={() => togglePublish(a.id)}
          >
            {a.is_published ? "Unpublish" : "Publish"}
          </button>
        </div>
      ))}
    </div>
  );
}
export default ArticleList;