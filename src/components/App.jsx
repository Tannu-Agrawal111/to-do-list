import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from "./Navbar.jsx"
import TasksPage from "../pages/TasksPage.jsx"
import NotesPage from "../pages/NotesPage.jsx"
import './App.css'

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <Router>
      <div className="app-wrapper">
        <Navbar />
        
        {/* Theme toggle moved to App.jsx for global access if needed, 
            but for now, we can keep it in the individual pages or Navbar */}
        <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 1000 }}>
          <button className="theme-toggle" onClick={toggleTheme} style={{ boxShadow: 'var(--shadow-lg)' }}>
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>

        <Routes>
          <Route path="/" element={<TasksPage />} />
          <Route path="/notes" element={<NotesPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
