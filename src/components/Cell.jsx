import React from 'react'
import '../styles/Cell.css'

const Cell = ({ isOn, row, col, onClick, isHinted }) => {
  const handleClick = () => {
    onClick(row, col)
  }

  const handleKeyDown = e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault() // Prevent scrolling on space
      handleClick()
    }
  }

  const classNames = [
    'cell',
    isOn ? 'cell-on' : 'cell-off',
    isHinted ? 'cell-hinted' : ''
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={classNames}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role='button'
      tabIndex={0}
      aria-label={`Cell ${row}-${col}, light is ${isOn ? 'on' : 'off'}${
        isHinted ? ', hint: click this cell' : ''
      }`}
      aria-pressed={isOn}
    />
  )
}

export default Cell
