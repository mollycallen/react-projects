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
  toggleCells,
  toggleSolutionCell,
  getRandomHint
} from '../utils/gameLogic'
import '../styles/Game.css'

const Game = () => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [isInfoOpen, setIsInfoOpen] = useState(false)
  const [gridSize, setGridSize] = useState(DEFAULT_GRID_SIZE)
  const [difficulty, setDifficulty] = useState(DEFAULT_DIFFICULTY)
  const [moveCount, setMoveCount] = useState(0)
  const [hintedCell, setHintedCell] = useState(null)

  // Initialize game state with lazy initialization to avoid recreating on every render
  const [gameState, setGameState] = useState(() => {
    const { grid, minMoves, solution } = createRandomGridWithMinMoves(
      DEFAULT_GRID_SIZE,
      DIFFICULTY_MAP[DEFAULT_DIFFICULTY]
    )
    return {
      grid,
      minMoves,
      solution,
      // Store initial values for reset (deep copy the grid, clone the Set)
      initialGrid: grid.map(row => [...row]),
      initialSolution: new Set(solution)
    }
  })

  // Start a new game with optional settings overrides
  const startNewGame = (newGridSize = gridSize, newDifficulty = difficulty) => {
    if (newGridSize !== gridSize) setGridSize(newGridSize)
    if (newDifficulty !== difficulty) setDifficulty(newDifficulty)

    const complexity = DIFFICULTY_MAP[newDifficulty]
    const { grid, minMoves, solution } = createRandomGridWithMinMoves(
      newGridSize,
      complexity
    )

    setGameState({
      grid,
      minMoves,
      solution,
      initialGrid: grid.map(row => [...row]),
      initialSolution: new Set(solution)
    })
    setMoveCount(0)
    setHintedCell(null)
  }

  // Handle cell click
  const handleCellClick = (row, col) => {
    const cellsToToggle = getCellsToToggle(row, col, gridSize)
    setGameState(prev => ({
      ...prev,
      grid: toggleCells(prev.grid, cellsToToggle),
      solution: toggleSolutionCell(prev.solution, row, col)
    }))
    setMoveCount(prev => prev + 1)
    setHintedCell(null)
  }

  // Handle reset - restore to initial state
  const handleReset = () => {
    setGameState(prev => ({
      ...prev,
      grid: prev.initialGrid.map(row => [...row]),
      solution: new Set(prev.initialSolution)
    }))
    setMoveCount(0)
    setHintedCell(null)
  }

  // Handle hint request
  const handleHint = () => {
    const hint = getRandomHint(gameState.solution)
    setHintedCell(hint)
  }

  return (
    <div className='game'>
      <Header
        onSettingsClick={() => setIsSettingsOpen(true)}
        onInfoClick={() => setIsInfoOpen(true)}
        moveCount={moveCount}
        minMoves={gameState.minMoves}
        onNewGame={startNewGame}
        onReset={handleReset}
        onHint={handleHint}
      />
      <div className='game__content'>
        <Board
          grid={gameState.grid}
          gridSize={gridSize}
          onCellClick={handleCellClick}
          onPlayAgain={startNewGame}
          moveCount={moveCount}
          hintedCell={hintedCell}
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
