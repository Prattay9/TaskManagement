import React, { useState, useEffect } from 'react'
import { validateTask } from '../utils/validation'
import './TaskForm.css'

function TaskForm({ onSubmit, initialData, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'Pending',
    dueDate: '',
    priority: 'Medium'
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initialData) {
      setFormData(initialData)
    }
  }, [initialData])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const { isValid, errors: validationErrors } = validateTask(formData)
    
    if (!isValid) {
      setErrors(validationErrors)
      return
    }
    
    onSubmit(formData)
    if (!initialData) {
      setFormData({
        title: '',
        description: '',
        status: 'Pending',
        dueDate: '',
        priority: 'Medium'
      })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <div className="form-group">
        <label>Title *</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={errors.title ? 'error-input' : ''}
        />
        {errors.title && <span className="error-text">{errors.title}</span>}
      </div>
      
      <div className="form-group">
        <label>Description *</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          className={errors.description ? 'error-input' : ''}
        />
        {errors.description && <span className="error-text">{errors.description}</span>}
      </div>
      
      <div className="form-group">
        <label>Status</label>
        <select name="status" value={formData.status} onChange={handleChange}>
          <option>Pending</option>
          <option>Completed</option>
        </select>
      </div>
      
      <div className="form-group">
        <label>Due Date (Optional)</label>
        <input type="date" name="dueDate" value={formData.dueDate} onChange={handleChange} />
      </div>
      
      <div className="form-group">
        <label>Priority</label>
        <select name="priority" value={formData.priority} onChange={handleChange}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>
      
      <div className="form-buttons">
        <button type="submit" className="submit-btn">
          {initialData ? 'Update Task' : 'Create Task'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="cancel-btn">
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default TaskForm
