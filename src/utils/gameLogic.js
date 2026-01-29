/**
 * Game logic utilities for Lights Out
 */

/**
 * Gets the coordinates of cells that should be toggled when a cell is clicked.
 * This includes the clicked cell and its orthogonal neighbors (up, down, left, right).
 *
 * @param {number} row - Row index of clicked cell
 * @param {number} col - Column index of clicked cell
 * @param {number} gridSize - Size of the grid (assumes square grid)
 * @returns {Array<{row: number, col: number}>} Array of cell coordinates to toggle
 */
export const getCellsToToggle = (row, col, gridSize) => {
  const cells = [];

  // Always include the clicked cell itself
  cells.push({ row, col });

  // Define the four orthogonal directions: up, down, left, right
  const directions = [
    { row: -1, col: 0 }, // Up
    { row: 1, col: 0 }, // Down
    { row: 0, col: -1 }, // Left
    { row: 0, col: 1 }, // Right
  ];

  // Check each direction and add valid neighbors
  directions.forEach((direction) => {
    const newRow = row + direction.row;
    const newCol = col + direction.col;

    // Check if the neighbor is within grid bounds
    if (isValidCell(newRow, newCol, gridSize)) {
      cells.push({ row: newRow, col: newCol });
    }
  });

  return cells;
};

/**
 * Checks if a cell coordinate is valid (within grid bounds)
 *
 * @param {number} row - Row index to check
 * @param {number} col - Column index to check
 * @param {number} gridSize - Size of the grid
 * @returns {boolean} True if cell is within bounds
 */
export const isValidCell = (row, col, gridSize) => {
  return row >= 0 && row < gridSize && col >= 0 && col < gridSize;
};

/**
 * Toggles specified cells in the grid
 *
 * @param {boolean[][]} grid - Current grid state
 * @param {Array<{row: number, col: number}>} cellsToToggle - Cells to toggle
 * @returns {boolean[][]} New grid with toggled cells
 */
export const toggleCells = (grid, cellsToToggle) => {
  // Create a deep copy of the grid to avoid mutations
  const newGrid = grid.map((row) => [...row]);

  // Toggle each specified cell
  cellsToToggle.forEach(({ row, col }) => {
    newGrid[row][col] = !newGrid[row][col];
  });

  return newGrid;
};

/**
 * Toggles a cell in/out of the solution set
 *
 * @param {Set<string>} solution - Current solution set
 * @param {number} row - Row index of clicked cell
 * @param {number} col - Column index of clicked cell
 * @returns {Set<string>} New solution set with cell toggled
 */
export const toggleSolutionCell = (solution, row, col) => {
  const newSolution = new Set(solution);
  const cellKey = `${row}-${col}`;

  if (newSolution.has(cellKey)) {
    newSolution.delete(cellKey);
  } else {
    newSolution.add(cellKey);
  }

  return newSolution;
};

/**
 * Gets a random hint from the solution set
 *
 * @param {Set<string>} solution - Current solution set
 * @returns {string|null} Cell key (e.g., "2-3") or null if no moves remain
 */
export const getRandomHint = (solution) => {
  if (solution.size === 0) return null;

  const solutionArray = Array.from(solution);
  return solutionArray[Math.floor(Math.random() * solutionArray.length)];
};

/**
 * Creates a randomized initial grid for a new game
 * Ensures the puzzle is solvable by simulating random clicks
 *
 * @param {number} gridSize - Size of the grid
 * @param {number} complexity - Number of random moves to make (higher = harder)
 * @returns {boolean[][]} Randomized grid
 */
export const createRandomGrid = (gridSize, complexity = 10) => {
  // Start with all lights off
  const grid = Array(gridSize)
    .fill(null)
    .map(() => Array(gridSize).fill(false));

  // Simulate random clicks to ensure solvability
  // (Any position reached by clicking can be solved by clicking)
  const moves = Math.min(complexity, gridSize * gridSize);

  for (let i = 0; i < moves; i++) {
    const randomRow = Math.floor(Math.random() * gridSize);
    const randomCol = Math.floor(Math.random() * gridSize);

    const cellsToToggle = getCellsToToggle(randomRow, randomCol, gridSize);
    cellsToToggle.forEach(({ row, col }) => {
      grid[row][col] = !grid[row][col];
    });
  }

  // Make sure we don't return a solved puzzle
  const hasLightsOn = grid.some((row) => row.some((cell) => cell));
  if (!hasLightsOn) {
    // If all lights are off, simulate a click on the corner to create a solvable puzzle
    const cellsToToggle = getCellsToToggle(0, 0, gridSize);
    cellsToToggle.forEach(({ row, col }) => {
      grid[row][col] = !grid[row][col];
    });
  }

  return grid;
};

/**
 * Checks if the game is won (all lights are off)
 *
 * @param {boolean[][]} grid - Current grid state
 * @returns {boolean} True if all lights are off
 */
export const checkWin = (grid) => {
  return grid.every((row) => row.every((cell) => !cell));
};

/**
 * Creates a randomized initial grid for a new game and calculates minimum moves.
 * Ensures the puzzle is solvable by simulating random clicks.
 * Tracks distinct cells clicked to determine minimum solution.
 *
 * @param {number} gridSize - Size of the grid
 * @param {number} complexity - Number of random moves to make (higher = harder)
 * @returns {{grid: boolean[][], minMoves: number, solution: Set<string>}} Randomized grid, minimum moves, and solution set
 */
export const createRandomGridWithMinMoves = (gridSize, complexity = 10) => {
  // Start with all lights off
  const grid = Array(gridSize)
    .fill(null)
    .map(() => Array(gridSize).fill(false));

  // Track how many times each cell is clicked
  const clickCounts = Array(gridSize)
    .fill(null)
    .map(() => Array(gridSize).fill(0));

  // Simulate random clicks to ensure solvability
  const moves = Math.min(complexity, gridSize * gridSize);

  for (let i = 0; i < moves; i++) {
    const randomRow = Math.floor(Math.random() * gridSize);
    const randomCol = Math.floor(Math.random() * gridSize);

    // Track this click
    clickCounts[randomRow][randomCol]++;

    const cellsToToggle = getCellsToToggle(randomRow, randomCol, gridSize);
    cellsToToggle.forEach(({ row, col }) => {
      grid[row][col] = !grid[row][col];
    });
  }

  // Build solution set: cells clicked an odd number of times
  const solution = new Set();
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      if (clickCounts[r][c] % 2 === 1) {
        solution.add(`${r}-${c}`);
      }
    }
  }

  // Make sure we don't return a solved puzzle
  const hasLightsOn = grid.some((row) => row.some((cell) => cell));
  if (!hasLightsOn) {
    // If all lights are off, simulate a click on the corner to create a solvable puzzle
    const cellsToToggle = getCellsToToggle(0, 0, gridSize);
    cellsToToggle.forEach(({ row, col }) => {
      grid[row][col] = !grid[row][col];
    });
    solution.clear();
    solution.add("0-0");
  }

  return { grid, minMoves: solution.size, solution };
};
