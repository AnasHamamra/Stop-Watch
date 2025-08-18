import React, { useState } from "react";

function AddTask({ addTask }) {
  const [newTask, setNewTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = newTask.trim();
    if (!value) {
      alert("Task cannot be empty");
      return;
    }
    addTask(value);
    setNewTask("");
  };

  return (
    <form onSubmit={handleSubmit} className="add-task">
      <input
        type="text"
        placeholder="Add new task..."
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddTask;
