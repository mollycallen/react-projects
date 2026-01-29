export const DIFFICULTY_MAP = {
  Beginner: 3,
  Easy: 7,
  Moderate: 12,
  Difficult: 18,
  "Super Hard": 25,
};

// Derived from DIFFICULTY_MAP to avoid duplication
export const DIFFICULTIES = Object.keys(DIFFICULTY_MAP);

export const GRID_SIZES = [3, 4, 5, 6, 7];

export const DEFAULT_GRID_SIZE = 5;
export const DEFAULT_DIFFICULTY = "Moderate";
