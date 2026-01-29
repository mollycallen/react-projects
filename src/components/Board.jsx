import React, { useState, useEffect, useCallback } from 'react'
import Cell from './Cell'
import WinModal from './WinModal'
import '../styles/Board.css'

const MAX_CELL_SIZE = 60

const Board = ({
  grid,
  gridSize,
  onCellClick,
  onPlayAgain,
  moveCount,
  hintedCell
}) => {
  /**
   * Calculate responsive cell size based on viewport and grid size
   */
  const calculateCellSize = useCallback(() => {
    const padding = 40 // Board padding (20px * 2)
    const viewportPadding = 32 // Extra padding from viewport edges
    const gap = window.innerWidth <= 480 ? 4 : 8
    const headerHeight = window.innerWidth <= 480 ? 120 : 130 // Increased for subheader

    const maxWidth = window.innerWidth - viewportPadding
    const maxHeight = window.innerHeight - headerHeight - viewportPadding

    // Calculate max cell size that fits width
    const maxCellByWidth = Math.floor(
      (maxWidth - padding - (gridSize - 1) * gap) / gridSize
    )

    // Calculate max cell size that fits height
    const maxCellByHeight = Math.floor(
      (maxHeight - padding - (gridSize - 1) * gap) / gridSize
    )

    // Use the smaller of: default size, width-constrained, or height-constrained
    return Math.min(MAX_CELL_SIZE, maxCellByWidth, maxCellByHeight)
  }, [gridSize])

  const [cellSize, setCellSize] = useState(calculateCellSize)

  // Recalculate cell size on resize or gridSize change
  useEffect(() => {
    const handleResize = () => setCellSize(calculateCellSize())

    // Update immediately when gridSize changes
    handleResize()

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [calculateCellSize])

  const isWon = grid.every(row => row.every(cell => !cell))

  const boardStyle = {
    gridTemplateColumns: `repeat(${gridSize}, ${cellSize}px)`,
    '--cell-size': `${cellSize}px`
  }

  return (
    <>
      <div className='board' style={boardStyle}>
        {grid.map((row, rowIndex) =>
          row.map((isOn, colIndex) => (
            <Cell
              key={`${rowIndex}-${colIndex}`}
              isOn={isOn}
              row={rowIndex}
              col={colIndex}
              onClick={onCellClick}
              isHinted={hintedCell === `${rowIndex}-${colIndex}`}
            />
          ))
        )}
      </div>
      {isWon && <WinModal onPlayAgain={onPlayAgain} moveCount={moveCount} />}
    </>
  )
}

export default Board
