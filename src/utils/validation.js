export function validateTask(task) {
  const errors = {}
  
  if (!task.title || task.title.trim() === '') {
    errors.title = 'Title is required'
  } else if (task.title.length < 3) {
    errors.title = 'Title must be at least 3 characters'
  }
  
  if (!task.description || task.description.trim() === '') {
    errors.description = 'Description is required'
  } else if (task.description.length < 5) {
    errors.description = 'Description must be at least 5 characters'
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}