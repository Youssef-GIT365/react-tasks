import React, { useState } from "react";

const AdvancedTodo = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");

  const isInvalid = task.trim().length === 0 || task.trim().length < 3;

  const handleInputChange = (e) => {
    const value = e.target.value;
    setTask(value);

    if (value.trim().length === 0) {
      setError("Input cannot be empty");
    } else if (value.trim().length < 3) {
      setError("Task must be at least 3 characters");
    } else {
      setError("");
    }
  };

  const addTask = () => {
    if (!isInvalid) {
      setTodos([...todos, { id: Date.now(), text: task }]);
      setTask("");
    }
  };

  const deleteTask = (id) => {
    setTodos(todos.filter((item) => item.id !== id));
  };

  return (
    <div>
      <h2>Total Tasks: {todos.length}</h2>

      <input
        type="text"
        value={task}
        onChange={handleInputChange}
        placeholder="Enter task..."
      />

      <button onClick={addTask} disabled={isInvalid}>
        Add Task
      </button>

      {error && <p style={{ color: "red", fontSize: "12px" }}>{error}</p>}

      <ul>
        {todos.map((item) => (
          <li key={item.id}>
            {item.text}
            <button onClick={() => deleteTask(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdvancedTodo;
