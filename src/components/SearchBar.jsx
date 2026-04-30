import React from 'react'
import './SearchBar.css'

function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <input
      type="text"
      placeholder="🔍 Search tasks by title..."
      value={searchTerm}
      onChange={(e) => onSearchChange(e.target.value)}
      className="search-input"
    />
  )
}

export default SearchBar
