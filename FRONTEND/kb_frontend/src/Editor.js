
import { useState, useEffect } from "react";
import API from "./api";

function Editor({ selectedArticle, refresh }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (selectedArticle) {
      setTitle(selectedArticle.title);
      setContent(selectedArticle.content);
    }
  }, [selectedArticle]);

const saveArticle = async () => {
  let isPublished = false;

  const confirmPublish = window.confirm("Do you want to publish this article now?");
  if (confirmPublish) {
    isPublished = true;
  }

  if (selectedArticle) {
    await API.put(`articles/${selectedArticle.id}/`, {
      title,
      content,
      is_published: isPublished,
    });
  } else {
    await API.post("articles/", {
      title,
      content,
      is_published: isPublished,
    });
  }

  setTitle("");
  setContent("");
  refresh();
};
  const improveText = async () => {
    const res = await API.post("ai/improve/", { text: content });
    setContent(res.data.improved_text);
  };

  return (
    <div className="editor">
      <h3>{selectedArticle ? "Edit Article" : "Create Article"}</h3>

      <input
        value={title}
        placeholder="Enter title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        value={content}
        placeholder="Write content..."
        onChange={(e) => setContent(e.target.value)}
      />

      <button className="btn-ai" onClick={improveText}>
        Improve ✨
      </button>

      <button className="btn-primary" onClick={saveArticle}>
        {selectedArticle ? "Update" : "Save"}
      </button>
    </div>
  );
}

export default Editor;