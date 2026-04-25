import React, { useState } from 'react'

const Form = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    
    onAdd(text, priority);
    setText('');
    setPriority('medium');
  };

  return (
    <form className="form-group" onSubmit={handleSubmit}>
      <input 
        type="text" 
        className="input-main" 
        placeholder="What needs to be done?" 
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <select 
        className="input-main" 
        style={{ flex: '0 0 100px' }}
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="low">Low</option>
        <option value="medium">Med</option>
        <option value="high">High</option>
      </select>
      <button type="submit" className="btn-add">
        Add
      </button>
    </form>
  )
}

export default Form
