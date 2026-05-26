# Sliding Puzzle Game

A classic 3x3 sliding puzzle game built with vanilla HTML, CSS, and JavaScript.

## About

This is a browser-based implementation of the traditional sliding puzzle game where you arrange numbered tiles (1-8) in order by sliding them into the empty space.

## Features

- **Solvable Puzzles**: Uses inversion counting algorithm to ensure every shuffled puzzle has a solution
- **Simple Controls**: Click any tile adjacent to the empty space to slide it
- **Win Detection**: Automatically detects when you've solved the puzzle
- **Responsive Design**: Clean, centered layout that works on different screen sizes

## How to Play

1. Open `index.html` in your web browser
2. Click on any tile that's next to the empty space to slide it
3. Continue sliding tiles until they're arranged in order from 1-8
4. The empty space should end up in the bottom-right corner
5. A congratulations message appears when you win!

## Game Rules

- Only tiles adjacent to the empty space can be moved
- Tiles can move horizontally or vertically (not diagonally)
- The goal is to arrange numbers 1-8 sequentially

## File Structure

```
puzzle/
├── index.html    # Main HTML structure
├── style.css     # Styling and layout
├── script.js     # Game logic and interactivity
└── README.md     # This file
```

## Technical Details

### Key Functions

- `shuffleTiles()`: Randomly shuffles the puzzle while ensuring it's solvable
- `isSolvable()`: Checks if a puzzle configuration can be solved using inversion counting
- `move()`: Handles tile movement when clicked
- `isAdjacent()`: Verifies if two tiles are next to each other
- `checkWin()`: Detects if the puzzle has been solved

### Technologies Used

- HTML5
- CSS3 (Grid Layout, Flexbox)
- Vanilla JavaScript (ES6+)

## Browser Compatibility

Works in all modern browsers that support:
- CSS Grid
- ES6 JavaScript features
- DOM manipulation
