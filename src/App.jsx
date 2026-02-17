import { useState } from "react";
import axios from "axios";

export default function App() {
  const [formData, setFormData] = useState({
    author: "",
    title: "",
    body: "",
    public: false,
  });

  const [isSending, setIsSending] = useState(false);

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.type === "checkbox" ? e.target.checked : e.target.value,
    });
  };

  const handleSubmit = (e) => {
    setIsSending(true);
    axios
      .post("https://67c5b4f3351c081993fb1ab6.mockapi.io/api/posts", formData)
      .then((response) => {
        console.log("Post sent successfully!");
        console.table(response.data);
        setIsSending(false);
      });
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="author">Author</label>
          <input
            id="author"
            value={formData.author}
            onChange={handleFormChange}
            name="author"
            type="text"
          />
        </div>
        <div>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            value={formData.title}
            onChange={handleFormChange}
            name="title"
            type="text"
          />
        </div>
        <div>
          <label htmlFor="body">Body</label>
          <textarea
            id="body"
            value={formData.body}
            onChange={handleFormChange}
            name="body"
            type="text"
          />
        </div>
        <div>
          <input
            id="public"
            checked={formData.public}
            onChange={handleFormChange}
            name="public"
            type="checkbox"
          />
          <label htmlFor="public">Make the post public</label>
        </div>
        <button type="submit" disabled={isSending}>
          Post
        </button>
      </form>
    </>
  );
}
