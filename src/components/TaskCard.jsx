import React from 'react'
import './TaskCard.css'

function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const priorityColors = {
    High: '#ff4444',
    Medium: '#ffa500',
    Low: '#00c851'
  }

  return (
    <div className={`task-card ${task.status === 'Completed' ? 'completed' : 'pending'}`}>
      <div className="task-header">
        <h3 className={task.status === 'Completed' ? 'completed-title' : ''}>
          {task.title}
        </h3>
        {task.priority && (
          <span className="priority-badge" style={{ backgroundColor: priorityColors[task.priority] }}>
            {task.priority}
          </span>
        )}
      </div>
      
      <p className="task-description">{task.description}</p>
      
      <div className="task-meta">
        {task.dueDate && (
          <span>📅 Due: {new Date(task.dueDate).toLocaleDateString()}</span>
        )}
        <span>📌 Status: {task.status}</span>
      </div>
      
      <div className="task-actions">
        <button onClick={() => onToggle(task.id)} className="btn-complete">
          {task.status === 'Completed' ? '✓ Completed' : '○ Mark Complete'}
        </button>
        <button onClick={() => onEdit(task)} className="btn-edit">
          ✏️ Edit
        </button>
        <button onClick={() => onDelete(task.id)} className="btn-delete">
          🗑️ Delete
        </button>
      </div>
    </div>
  )
}

export default TaskCard
