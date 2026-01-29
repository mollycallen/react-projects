# Lights Out Game - Development Plan

## Game Overview

A puzzle game with a grid of lights. Clicking a light toggles it AND its adjacent neighbors (up, down, left, right). The goal is to turn all lights OFF.

---

## Development Steps

### Step 1: Basic Grid Display

- Create a static 5×5 grid of cells
- Basic styling (light on = yellow, light off = dark)
- **Learn:** Component structure, CSS Grid, mapping arrays

### Step 2: Toggle Single Cell

- Add click handler to toggle individual cells
- Manage grid state with useState
- **Learn:** State management, event handling

### Step 3: Lights Out Logic

- Clicking a cell toggles it AND adjacent cells
- Create utility function for neighbor detection
- **Learn:** Array manipulation, helper functions

### Step 4: Win Detection

- Detect when all lights are off
- Display win message
- **Learn:** Derived state, conditional rendering

### Step 5: Game Controls

- Add "New Game" button with randomized starting board
- Add move counter
- **Learn:** Game state reset, counting actions

### Step 6: Polish & Enhancements

- Add animations/transitions
- Grid size selector (3×3, 5×5, 7×7)
- Optional: Ensure puzzle is solvable

---

## File Structure (Final)

```
src/
├── components/
│   ├── Game.jsx
│   ├── Board.jsx
│   └── Cell.jsx
├── styles/
│   ├── Game.css
│   ├── Board.css
│   └── Cell.css
└── utils/
    └── gameLogic.js
```

---

## Ready to Start?

Let me know when you're ready for **Step 1: Basic Grid Display**!
