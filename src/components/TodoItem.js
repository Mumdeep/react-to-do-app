import React from "react";

function TodoItem({ todo, index, toggleTask, deleteTask }) {
  return (
    <li className={todo.completed ? "completed" : ""}>
      <span onClick={() => toggleTask(index)}>{todo.text}</span>
      <button onClick={() => deleteTask(index)}>❌</button>
    </li>
  );
}

export default TodoItem;
