import React from 'react'
import './FilterBar.css'

function FilterBar({ currentFilter, onFilterChange }) {
  const filters = ['All', 'Pending', 'Completed']

  return (
    <div className="filter-bar">
      {filters.map(filter => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`filter-btn ${currentFilter === filter ? 'active' : ''}`}
        >
          {filter}
        </button>
      ))}
    </div>
  )
}

export default FilterBar