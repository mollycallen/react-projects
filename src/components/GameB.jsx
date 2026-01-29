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

  // Initialize with a new puzzle
  const initialPuzzle = createRandomGridWithMinMoves(
    DEFAULT_GRID_SIZE,
    DIFFICULTY_MAP[DEFAULT_DIFFICULTY]
  )
  const [grid, setGrid] = useState(initialPuzzle.grid)
  const [initialGrid, setInitialGrid] = useState(initialPuzzle.grid)
  const [minMoves, setMinMoves] = useState(initialPuzzle.minMoves)
  const [solution, setSolution] = useState(initialPuzzle.solution)
  const [initialSolution, setInitialSolution] = useState(initialPuzzle.solution)
  const [hintedCell, setHintedCell] = useState(null)

  // Start a new game with optional settings overrides
  const startNewGame = (newGridSize = gridSize, newDifficulty = difficulty) => {
    if (newGridSize !== gridSize) setGridSize(newGridSize)
    if (newDifficulty !== difficulty) setDifficulty(newDifficulty)

    const complexity = DIFFICULTY_MAP[newDifficulty]
    const {
      grid: newGrid,
      minMoves: newMinMoves,
      solution: newSolution
    } = createRandomGridWithMinMoves(newGridSize, complexity)
    setGrid(newGrid)
    setInitialGrid(newGrid)
    setMinMoves(newMinMoves)
    setSolution(newSolution)
    setInitialSolution(newSolution)
    setMoveCount(0)
    setHintedCell(null)
  }

  // Handle cell click
  const handleCellClick = (row, col) => {
    const cellsToToggle = getCellsToToggle(row, col, gridSize)
    setGrid(toggleCells(grid, cellsToToggle))
    setSolution(toggleSolutionCell(solution, row, col))
    setMoveCount(prev => prev + 1)
    setHintedCell(null)
  }

  // Handle reset
  const handleReset = () => {
    setGrid(initialGrid)
    setSolution(initialSolution)
    setMoveCount(0)
    setHintedCell(null)
  }

  // Handle hint request
  const handleHint = () => {
    const hint = getRandomHint(solution)
    setHintedCell(hint)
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
        onHint={handleHint}
      />
      <div className='game__content'>
        <Board
          grid={grid}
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
