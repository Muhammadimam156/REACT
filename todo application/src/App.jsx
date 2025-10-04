import { useState } from "react";
import "./App.css";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  
  const addTodo = () => {
    if (task.trim() === "") return;
    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setTask("");
  };


  const startEdit = (id, text) => {
    setIsEditing(true);
    setCurrentId(id);
    setTask(text);
  };

 
  const saveUpdate = () => {
    setTodos(
      todos.map((todo) =>
        todo.id === currentId ? { ...todo, text: task } : todo
      )
    );
    setIsEditing(false);
    setTask("");
    setCurrentId(null);
  };


  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="app">
      <div className="todo-container">
        <h1>Todo App (CRUD) Using React</h1>

        {/* Input Section */}
        <div className="input-section">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter a task..."
          />
          {isEditing ? (
            <button onClick={saveUpdate} className="update-btn">Update</button>
          ) : (
            <button onClick={addTodo} className="add-btn">Add</button>
          )}
        </div>

        {/* Todo List */}
        <ul className="todo-list">
          {todos.length === 0 && <p className="empty">No tasks yet!</p>}
          {todos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <span
                onClick={() => toggleComplete(todo.id)}
                className={todo.completed ? "completed" : ""}
              >
                {todo.text}
              </span>
              <div className="actions">
                <button
                  onClick={() => startEdit(todo.id, todo.text)}
                  className="edit-btn"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
