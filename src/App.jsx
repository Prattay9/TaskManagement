import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import AddEditTaskPage from './pages/AddEditTaskPage'
import './App.css'

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved === 'true'
  })

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode)
  }, [darkMode])

  return (
    <div className={darkMode ? 'dark-mode' : 'light-mode'}>
      <button 
        onClick={() => setDarkMode(!darkMode)} 
        className="theme-toggle"
        aria-label="Toggle theme"
      >
        {darkMode ? '☀️' : '🌙'}
      </button>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/add" element={<AddEditTaskPage />} />
        <Route path="/edit/:id" element={<AddEditTaskPage />} />
      </Routes>
    </div>
  )
}

export default App