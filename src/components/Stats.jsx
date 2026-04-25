import React from 'react'

const Stats = ({ todos }) => {
  const total = todos.length;
  const completed = todos.filter(t => t.isDone).length;
  const pending = total - completed;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <span className="stat-value">{total}</span>
        <span className="stat-label">Total</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{pending}</span>
        <span className="stat-label">Pending</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{percentage}%</span>
        <span className="stat-label">Done</span>
      </div>
    </div>
  )
}

export default Stats
