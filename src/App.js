import React, { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);

  // Add new task
  const addTask = (task) => {
    if (task.trim() === "") return;
    setTodos([...todos, { text: task, completed: false }]);
  };

  // Toggle complete
  const toggleTask = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  // Delete task
  const deleteTask = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div className="app">
      <h1>React To-Do App ✅</h1>
      <TodoInput addTask={addTask} />
      <TodoList todos={todos} toggleTask={toggleTask} deleteTask={deleteTask} />
      {todos.length === 0 && <p>No tasks yet 😴</p>}
    </div>
  );
}

export default App;
