import React from 'react'
import './SearchOverlay.css'

const SearchOverlay = ({ isOpen, onClose }) => {
  return (
    <div className={`search-overlay ${isOpen ? 'active' : ''}`} id="searchOverlay">
      <button className="close-search" id="closeSearch" onClick={onClose}>✕</button>
      <form className="search-form">
        <input type="text" className="search-input" placeholder="What are you looking for?" />
        <button type="submit" className="search-submit">
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </button>
      </form>
    </div>
  )
}

export default SearchOverlay