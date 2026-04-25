import React, { useState } from 'react'

const List = ({ todos, onToggle, onDelete, onEdit }) => {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const handleEditClick = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const handleSave = (id) => {
    if (editText.trim()) {
      onEdit(id, editText);
      setEditingId(null);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditText('');
  };

  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>No tasks found. Relax or add a new one!</p>
      </div>
    )
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo.id} className="todo-item">
          {editingId === todo.id ? (
            // Editing Mode
            <div className="todo-content editing">
              <input 
                type="text" 
                className="input-main edit-input"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                autoFocus
              />
              <div className="edit-actions">
                <button className="btn-icon save" onClick={() => handleSave(todo.id)}>💾</button>
                <button className="btn-icon cancel" onClick={handleCancel}>❌</button>
              </div>
            </div>
          ) : (
            // Normal Mode
            <>
              <input 
                type="checkbox" 
                className="todo-checkbox"
                checked={todo.isDone}
                onChange={() => onToggle(todo.id)}
              />
              <div className="todo-content">
                <span className={`todo-text ${todo.isDone ? 'completed' : ''}`}>
                  {todo.text}
                </span>
                <span className={`priority-badge priority-${todo.priority}`}>
                  {todo.priority}
                </span>
              </div>
              <div className="item-actions">
                <button 
                  className="btn-icon edit" 
                  onClick={() => handleEditClick(todo)}
                  title="Edit task"
                >
                  ✏️
                </button>
                <button 
                  className="btn-icon delete" 
                  onClick={() => onDelete(todo.id)}
                  title="Delete task"
                >
                  🗑️
                </button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  )
}

export default List
