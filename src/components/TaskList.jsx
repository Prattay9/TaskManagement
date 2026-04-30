import React, { useState } from 'react'
import TaskCard from './TaskCard'
import './TaskList.css'

function TaskList({ tasks, onToggle, onEdit, onDelete }) {
  const [currentPage, setCurrentPage] = useState(1)
  const tasksPerPage = 5

  const indexOfLast = currentPage * tasksPerPage
  const indexOfFirst = indexOfLast - tasksPerPage
  const currentTasks = tasks.slice(indexOfFirst, indexOfLast)
  const totalPages = Math.ceil(tasks.length / tasksPerPage)

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>No tasks found. Create your first task! 🚀</p>
      </div>
    )
  }

  return (
    <div className="task-list">
      <div className="tasks-wrapper">
        {currentTasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
      
      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setCurrentPage(prev => prev - 1)}
            disabled={currentPage === 1}
            className="page-btn"
          >
            Previous
          </button>
          <span className="page-info">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(prev => prev + 1)}
            disabled={currentPage === totalPages}
            className="page-btn"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}

export default TaskList
