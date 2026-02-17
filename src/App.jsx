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
    console.log("updated value: ", e.target.value);
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <div>
        <label htmlFor="author">Author</label>
        <input
          value={formData.author}
          onChange={handleFormChange}
          name="author"
          type="text"
        />
      </div>
      <div>
        <label htmlFor="title">Title</label>
        <input
          value={formData.title}
          onChange={handleFormChange}
          name="title"
          type="text"
        />
      </div>
      <div>
        <label htmlFor="body">Body</label>
        <input
          value={formData.body}
          onChange={handleFormChange}
          name="body"
          type="text"
        />
      </div>
      <div>
        <input
          checked={formData.public}
          onChange={handleFormChange}
          name="public-check"
          type="checkbox"
        />
        <label htmlFor="public-check">Rendi il post pubblico</label>
      </div>
    </>
  );
}
