import React, { useState } from 'react'
import Board from './Board'
import Header from './Header'
import SettingsSlider from './SettingsSlider'
import InfoSlider from './InfoSlider'
import {
  DEFAULT_GRID_SIZE,
  DEFAULT_DIFFICULTY,
  DIFFICULTY_MAP
} from '../utils/constants'
import {
  createRandomGridWithMinMoves,
  getCellsToToggle,
  toggleCells
} from '../utils/gameLogic'
import '../styles/Game.css'

const Game = () => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [isInfoOpen, setIsInfoOpen] = useState(false)
  const [gridSize, setGridSize] = useState(DEFAULT_GRID_SIZE)
  const [difficulty, setDifficulty] = useState(DEFAULT_DIFFICULTY)
  const [moveCount, setMoveCount] = useState(0)
  // FIX: Add gameId to track game instances
  const [gameId, setGameId] = useState(0)

  // Initialize with a new puzzle
  const initialPuzzle = createRandomGridWithMinMoves(
    DEFAULT_GRID_SIZE,
    DIFFICULTY_MAP[DEFAULT_DIFFICULTY]
  )
  const [grid, setGrid] = useState(initialPuzzle.grid)
  const [initialGrid, setInitialGrid] = useState(initialPuzzle.grid)
  const [minMoves, setMinMoves] = useState(initialPuzzle.minMoves)

  // Start a new game with optional settings overrides
  const startNewGame = (newGridSize = gridSize, newDifficulty = difficulty) => {
    if (newGridSize !== gridSize) setGridSize(newGridSize)
    if (newDifficulty !== difficulty) setDifficulty(newDifficulty)

    const complexity = DIFFICULTY_MAP[newDifficulty]
    const { grid: newGrid, minMoves: newMinMoves } =
      createRandomGridWithMinMoves(newGridSize, complexity)
    setGrid(newGrid)
    setInitialGrid(newGrid)
    setMinMoves(newMinMoves)
    setMoveCount(0)
    // FIX: Increment gameId to force Board cells to re-render
    setGameId(prev => prev + 1)
  }

  // Handle cell click
  const handleCellClick = (row, col) => {
    const cellsToToggle = getCellsToToggle(row, col, gridSize)
    setGrid(toggleCells(grid, cellsToToggle))
    setMoveCount(prev => prev + 1)
  }

  // Handle reset
  const handleReset = () => {
    setGrid(initialGrid)
    setMoveCount(0)
  }

  return (
    <div className='game'>
      <Header
        onSettingsClick={() => setIsSettingsOpen(true)}
        onInfoClick={() => setIsInfoOpen(true)}
        moveCount={moveCount}
        minMoves={minMoves}
        onNewGame={startNewGame}
        onReset={handleReset}
      />
      <div className='game__content'>
        <Board
          gameId={gameId} // FIX: Pass gameId to Board
          grid={grid}
          gridSize={gridSize}
          onCellClick={handleCellClick}
          onPlayAgain={startNewGame}
          moveCount={moveCount}
        />
      </div>
      <SettingsSlider
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        gridSize={gridSize}
        onGridSizeChange={newSize => startNewGame(newSize, difficulty)}
        onDifficultyChange={newDifficulty =>
          startNewGame(gridSize, newDifficulty)
        }
        difficulty={difficulty}
      />
      <InfoSlider isOpen={isInfoOpen} onClose={() => setIsInfoOpen(false)} />
    </div>
  )
}

export default Game
