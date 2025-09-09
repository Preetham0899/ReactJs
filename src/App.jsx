import React, { useEffect, useMemo, useState } from 'react';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';

const STORAGE_KEY = 'react_todo_tasks_v1';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState('all'); // all | active | completed

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      { id: crypto.randomUUID?.() ?? String(Date.now()), text: trimmed, completed: false },
      ...prev
    ]);
  };

  const updateTask = (id, newText) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText.trim() } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((t) => !t.completed));
  };

  const filteredTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((t) => !t.completed);
    if (filter === 'completed') return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  const activeCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">To-Do</h1>
        
      </header>

      <main className="app__main">
        <TaskForm onAdd={addTask} />
        <div className="toolbar" aria-label="Task filters">
          <div className="filters" role="tablist" aria-label="Filter tasks">
            <button
              role="tab"
              aria-selected={filter === 'all'}
              className={`chip ${filter === 'all' ? 'chip--active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              role="tab"
              aria-selected={filter === 'active'}
              className={`chip ${filter === 'active' ? 'chip--active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Active
            </button>
            <button
              role="tab"
              aria-selected={filter === 'completed'}
              className={`chip ${filter === 'completed' ? 'chip--active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
          </div>
          <div className="toolbar__spacer" />
          <div className="counts">
            <span>{activeCount} left</span>
            <button
              className="link-btn"
              onClick={clearCompleted}
              disabled={tasks.length === activeCount}
            >
              Clear completed
            </button>
          </div>
        </div>

        <TaskList
          tasks={filteredTasks}
          onToggle={toggleComplete}
          onDelete={deleteTask}
          onUpdate={updateTask}
        />
      </main>

      
    </div>
  );
}
