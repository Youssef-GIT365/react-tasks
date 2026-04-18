import React, { useState } from "react";

const ChildComponent = ({ onAddUser }) => {
  const [formData, setFormData] = useState({ name: "", age: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const ageNum = parseInt(formData.age);

    if (formData.name.trim() === "") {
      setError("Name is required");
      return;
    }

    if (isNaN(ageNum) || ageNum <= 18) {
      setError("Age must be a number greater than 18");
      return;
    }

    onAddUser(formData);

    setFormData({ name: "", age: "" });
    setError("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      <input
        type="number"
        placeholder="Age"
        value={formData.age}
        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
      />
      <button type="submit">Add User</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
};

export default ChildComponent;
