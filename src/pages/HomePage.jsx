import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage'
import TaskList from '../components/TaskList'
import FilterBar from '../components/FilterBar'
import SearchBar from '../components/SearchBar'
import './HomePage.css'

function HomePage() {
  const [tasks, setTasks] = useLocalStorage('tasks', [])
  const [filter, setFilter] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredTasks, setFilteredTasks] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    let result = tasks
    
    if (filter !== 'All') {
      result = result.filter(task => task.status === filter)
    }
    
    if (searchTerm) {
      result = result.filter(task =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    
    setFilteredTasks(result)
  }, [tasks, filter, searchTerm])

  const handleToggle = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId
        ? { ...task, status: task.status === 'Completed' ? 'Pending' : 'Completed' }
        : task
    ))
  }

  const handleDelete = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(tasks.filter(task => task.id !== taskId))
    }
  }

  const handleEdit = (task) => {
    navigate(`/edit/${task.id}`, { state: { task } })
  }

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>Task Manager</h1>
        <button onClick={() => navigate('/add')} className="add-task-btn">
          + Add New Task
        </button>
      </div>
      
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <FilterBar currentFilter={filter} onFilterChange={setFilter} />
      
      <div className="tasks-section">
        <h2>Tasks ({filteredTasks.length})</h2>
        <TaskList
          tasks={filteredTasks}
          onToggle={handleToggle}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  )
}

export default HomePage