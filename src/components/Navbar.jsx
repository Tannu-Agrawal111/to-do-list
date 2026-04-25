import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="main-nav">
      <div className="nav-logo">
        Productivity <span>Dashboard</span>
      </div>
      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          ✅ Tasks
        </NavLink>
        <NavLink to="/notes" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          📝 Notes
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar
