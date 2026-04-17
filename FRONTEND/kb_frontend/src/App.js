
import { useState } from "react";
import ArticleList from "./ArticleList";
import Editor from "./Editor";
import "./styles.css";

function App() {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [page, setPage] = useState("list"); // list | published | create

  const refresh = () => {
    setSelectedArticle(null);
    setPage("list");
  };

  return (
    <div className="container">
      <h1> AI ASSISTED ARTICLES</h1>

      {/* 🔹 Navigation */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setPage("list")}>All Articles</button>
        <button onClick={() => setPage("published")}>Published</button>
        <button onClick={() => setPage("create")}>+ Create</button>
      </div>

      {/* 🔹 Pages */}
      {page === "create" && (
        <Editor
          selectedArticle={selectedArticle}
          refresh={refresh}
        />
      )}

      {(page === "list" || page === "published") && (
        <ArticleList
          setSelectedArticle={(a) => {
            setSelectedArticle(a);
            setPage("create");
          }}
          page={page}
        />
      )}
    </div>
  );
}

export default App;