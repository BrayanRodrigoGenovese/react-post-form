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
      <input
        value={formData.author}
        onChange={handleFormChange}
        name="author"
        type="text"
      />
      <input
        value={formData.title}
        onChange={handleFormChange}
        name="title"
        type="text"
      />
      <input
        value={formData.body}
        onChange={handleFormChange}
        name="body"
        type="text"
      />
    </>
  );
}
