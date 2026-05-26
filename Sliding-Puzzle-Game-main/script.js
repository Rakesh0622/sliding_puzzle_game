const puzzle = document.getElementById('puzzle');

// Create tile values from 1 to 8 plus an empty slot (null)
let tiles = [...Array(8).keys()].map(n => n + 1);
tiles.push(null); // Empty tile

// Function to check if a puzzle is solvable
function isSolvable(tiles) {
  let inversions = 0;
  for (let i = 0; i < tiles.length - 1; i++) {
    for (let j = i + 1; j < tiles.length; j++) {
      if (tiles[i] && tiles[j] && tiles[i] > tiles[j]) {
        inversions++;
      }
    }
  }
  return inversions % 2 === 0;
}

// Shuffle function: Randomly shuffle the tiles and check if it's solvable
function shuffleTiles() {
  do {
    tiles.sort(() => Math.random() - 0.5); // Random shuffle
  } while (!isSolvable(tiles)); // Repeat if the shuffle is not solvable
}

// Initial shuffle and render
shuffleTiles();

function render() {
  puzzle.innerHTML = '';
  tiles.forEach((value, index) => {
    const tile = document.createElement('div');
    tile.className = 'tile';
    if (value === null) {
      tile.classList.add('empty');
    } else {
      tile.textContent = value;
      tile.addEventListener('click', () => move(index));
    }
    puzzle.appendChild(tile);
  });
}

// Move tile into the empty space
function move(index) {
  const emptyIndex = tiles.indexOf(null);
  const validMoves = [index - 1, index + 1, index - 3, index + 3];

  if (validMoves.includes(emptyIndex) && isAdjacent(index, emptyIndex)) {
    [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
    render();
    checkWin();
  }
}

// Check if two tiles are adjacent
function isAdjacent(i, j) {
  const row1 = Math.floor(i / 3), col1 = i % 3;
  const row2 = Math.floor(j / 3), col2 = j % 3;
  return Math.abs(row1 - row2) + Math.abs(col1 - col2) === 1;
}

// Check if the puzzle is solved
function checkWin() {
  const isSolved = tiles.slice(0, 8).every((val, i) => val === i + 1);
  if (isSolved && tiles[8] === null) {
    setTimeout(() => alert('🎉 You solved it!'), 200);
  }
}

render();
