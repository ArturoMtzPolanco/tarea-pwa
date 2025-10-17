import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [taskText, setTaskText] = useState('');
  const [tasks, setTasks] = useState([]);

  // Load tasks from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem('tasks');
      if (raw) setTasks(JSON.parse(raw));
    } catch (e) {
      console.error('Failed to parse tasks from localStorage', e);
    }
  }, []);

  // Persist tasks to localStorage when they change
  useEffect(() => {
    try {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    } catch (e) {
      console.error('Failed to save tasks to localStorage', e);
    }
  }, [tasks]);

  function addTask(e) {
    e && e.preventDefault();
    const text = taskText.trim();
    if (!text) return;
    const newTask = { id: Date.now(), text };
    setTasks(prev => [newTask, ...prev]);
    setTaskText('');
  }

  function removeTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  return (
    <div className="App">
      <div className="container">
        <div className="card">
          <header>
            <h1 className="title">To-Do List</h1>
            <div aria-hidden className="meta" />
          </header>
          <form onSubmit={addTask} className="todo-form">
          <input
            aria-label="Nueva tarea"
            placeholder="¿Qué quieres hacer?"
            value={taskText}
            onChange={e => setTaskText(e.target.value)}
          />
          <button type="submit">Agregar</button>
        </form>

          <ul className="todo-list">
          {tasks.length === 0 && <li className="empty">No hay tareas</li>}
          {tasks.map(task => (
            <li key={task.id} className="todo-item">
              <span>{task.text}</span>
              <button onClick={() => removeTask(task.id)} aria-label={`Eliminar ${task.text}`}>
                Eliminar
              </button>
            </li>
          ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
