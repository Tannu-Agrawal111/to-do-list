import { useState, useEffect } from 'react'
import Header from "../components/Header.jsx"
import Form from "../components/Form.jsx"
import List from "../components/List.jsx"
import Stats from "../components/Stats.jsx"

function TasksPage() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text, priority) => {
    const newTodo = {
      id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      text,
      priority,
      isDone: false,
      createdAt: new Date().toISOString()
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  const filteredTodos = todos.filter(todo => {
    const matchesFilter = 
      filter === 'all' ? true :
      filter === 'active' ? !todo.isDone :
      todo.isDone;
    
    const matchesSearch = todo.text.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  return (
    <div className='container' style={{ maxWidth: '700px' }}>
      <Header />
      
      <div className="dashboard-controls">
        <Stats todos={todos} />
        
        <div className="action-bar">
          <div className="search-wrapper" style={{ flex: 1, marginBottom: 0 }}>
            <input 
              type="text" 
              placeholder="🔍 Search tasks..." 
              className="input-main search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="filters">
            {['all', 'active', 'completed'].map((f) => (
              <button 
                key={f}
                className={`filter-btn ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="form-wrapper" style={{ marginTop: '1.5rem' }}>
          <Form onAdd={addTodo} />
        </div>
      </div>

      <div className="list-container">
        <List 
          todos={filteredTodos} 
          onToggle={toggleTodo} 
          onDelete={deleteTodo} 
          onEdit={editTodo}
        />
      </div>
      
      {todos.length > 0 && (
        <div className="footer-actions">
          <button 
            className="btn-clear-all" 
            onClick={() => setTodos(todos.filter(t => !t.isDone))}
          >
            🧹 Clear Completed Tasks
          </button>
        </div>
      )}
    </div>
  )
}

export default TasksPage
