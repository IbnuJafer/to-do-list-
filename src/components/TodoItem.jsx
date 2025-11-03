import React, { useState } from 'react';

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(todo.text);

  function saveEdit(e) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onEdit(todo.id, trimmed);
    setEditing(false);
  }

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`Toggle ${todo.text}`}
      />
      {editing ? (
        <form onSubmit={saveEdit} className="edit-form">
          <input value={value} onChange={e => setValue(e.target.value)} autoFocus />
          <button type="submit" className="btn btn--primary" title="Save">
            {/* check icon */}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="sr-only">Save</span>
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => { setEditing(false); setValue(todo.text); }} title="Cancel">
            {/* x icon */}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="sr-only">Cancel</span>
          </button>
        </form>
      ) : (
        <>
          <span className="todo-text" onDoubleClick={() => setEditing(true)}>{todo.text}</span>
          <button onClick={() => setEditing(true)} aria-label={`Edit ${todo.text}`} className="btn btn--accent btn--edit" title="Edit">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M3 21v-3a4 4 0 0 1 4-4h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" stroke="currentColor" strokeWidth="0" fill="currentColor" />
            </svg>
            <span className="sr-only">Edit</span>
          </button>
          <button onClick={() => onDelete(todo.id)} aria-label={`Delete ${todo.text}`} className="btn btn--danger btn--delete" title="Delete">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M3 6h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 6v14a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M10 11v6M14 11v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="sr-only">Delete</span>
          </button>
        </>
      )}
    </li>
  );
}