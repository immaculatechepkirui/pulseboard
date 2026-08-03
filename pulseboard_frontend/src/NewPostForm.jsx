import { useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000/api";

function NewPostForm({ userId, onPostCreated }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);

    if (!title.trim() || !body.trim()) {
      setFormError("Both title and body are required.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await axios.post(`${API_BASE}/users/${userId}/posts`, {
        title,
        body,
      });
      onPostCreated(response.data);
      setTitle("");
      setBody("");
    } catch (err) {
      const serverMessage = err.response?.data?.error;
      setFormError(serverMessage || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="new-post-form" onSubmit={handleSubmit}>
      <h3>Create a new post</h3>

      {formError && <p className="form-error">{formError}</p>}

      <label htmlFor="post-title">Title</label>
      <input
        id="post-title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="e.g. Weekly check-in"
      />

      <label htmlFor="post-body">Body</label>
      <textarea
        id="post-body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Write your update…"
        rows={3}
      />

      <button type="submit" disabled={submitting}>
        {submitting ? "Posting…" : "Post"}
      </button>
    </form>
  );
}

export default NewPostForm;