import React, { useMemo } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import NewTodo from './components/NewTodo';
import TodoList from './components/TodoList';
import './App.css';

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2,8);
}

export default function App() {
  const [todos, setTodos] = useLocalStorage('todos:v1', []);

  function addTodo(text) {
    setTodos(prev => [{ id: uid(), text, completed: false }, ...prev]);
  }

  function toggleTodo(id) {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }

  function deleteTodo(id) {
    setTodos(prev => prev.filter(t => t.id !== id));
  }

  function editTodo(id, text) {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, text } : t));
  }

  function clearCompleted() {
    setTodos(prev => prev.filter(t => !t.completed));
  }

  const counts = useMemo(() => ({
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  }), [todos]);

  return (
    <main className="app">
      <header className="app-header">
        <h1>Todo List</h1>
        <p className="subtitle">Organize your day — small wins add up</p>
      </header>
      <NewTodo onAdd={addTodo} />
      <div className="controls">
        <span>{counts.active} active / {counts.completed} completed</span>
        <button className="btn btn--ghost" onClick={clearCompleted} disabled={!counts.completed}>Clear completed</button>
      </div>
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo} />
    </main>
  );
}