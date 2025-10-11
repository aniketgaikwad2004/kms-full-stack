import React, { useState, useRef, useEffect } from 'react'
import { assets } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'
import './SearchBar.css' // Create this CSS file

const SearchBar = ({ data }) => {
  const navigate = useNavigate()
  const [input, setInput] = useState(data ? data : '')
  const [isFocused, setIsFocused] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const inputRef = useRef(null)

  const onSearchHandler = (e) => {
    e.preventDefault()
    if (input.trim()) {
      // Add button click animation
      const button = e.target.querySelector('button[type="submit"]') || e.target
      button.classList.add('search-button-click')
      setTimeout(() => {
        button.classList.remove('search-button-click')
      }, 300)
      
      navigate('/course-list/' + input)
    }
  }

  // Auto-focus effect when component mounts
  useEffect(() => {
    if (inputRef.current && data) {
      inputRef.current.focus()
    }
  }, [data])

  const handleFocus = () => {
    setIsFocused(true)
  }

  const handleBlur = () => {
    setIsFocused(false)
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
  }

  return (
    <form 
      onSubmit={onSearchHandler} 
      className={`search-bar-container ${isFocused ? 'focused' : ''} ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="search-icon-wrapper">
        <img 
          className="search-icon" 
          src={assets.search_icon} 
          alt="search_icon" 
        />
        {/* Animated pulse ring */}
        <div className={`pulse-ring ${isFocused ? 'active' : ''}`}></div>
      </div>
      
      <input 
        ref={inputRef}
        onChange={e => setInput(e.target.value)} 
        value={input} 
        type="text" 
        className="search-input"
        placeholder="Search for courses..."
        onFocus={handleFocus}
        onBlur={handleBlur}
      />
      
      <button 
        type='submit' 
        className={`search-button ${input.trim() ? 'has-text' : ''}`}
      >
        <span className="button-text">Search</span>
        <span className="button-icon">🔍</span>
        {/* Ripple effect element */}
        <span className="button-ripple"></span>
      </button>

      {/* Floating suggestions animation */}
      {isFocused && input.length === 0 && (
        <div className="search-suggestions">
          <span className="suggestion-item">Web Development</span>
          <span className="suggestion-item">Data Science</span>
          <span className="suggestion-item">Mobile Development</span>
        </div>
      )}
    </form>
  )
}

export default SearchBar