import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { v4 as uuidv4 } from 'uuid'
import { useLocalStorage } from '../hooks/useLocalStorage'
import TaskForm from '../components/TaskForm'
import './AddEditTaskPage.css'

function AddEditTaskPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [tasks, setTasks] = useLocalStorage('tasks', [])
  const taskToEdit = location.state?.task || null

  const handleSubmit = (formData) => {
    if (taskToEdit) {
      setTasks(tasks.map(task =>
        task.id === taskToEdit.id
          ? { ...formData, id: taskToEdit.id, createdAt: taskToEdit.createdAt }
          : task
      ))
    } else {
      const newTask = {
        ...formData,
        id: uuidv4(),
        createdAt: new Date().toISOString()
      }
      setTasks([...tasks, newTask])
    }
    navigate('/')
  }

  const handleCancel = () => {
    navigate('/')
  }

  return (
    <div className="add-edit-container">
      <h1 className="page-title">
        {taskToEdit ? 'Edit Task' : 'Add New Task'}
      </h1>
      <TaskForm
        onSubmit={handleSubmit}
        initialData={taskToEdit}
        onCancel={handleCancel}
      />
    </div>
  )
}

export default AddEditTaskPage
