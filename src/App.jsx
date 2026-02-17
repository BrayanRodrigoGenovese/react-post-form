import { useState } from "react";

export default function App() {
  const [formData, setFormData] = useState({
    author: "",
    title: "",
    body: "",
    public: false,
  });

  const handleFormChange = (e) => {
    console.log("updated name: ", e.target.name);
    console.log(
      "updated value: ",
      e.target.type === "checkbox" ? e.target.checked : e.target.value,
    );

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.type === "checkbox" ? e.target.checked : e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.table(formData);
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
          <input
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
        <button type="submit">Post</button>
      </form>
    </>
  );
}
