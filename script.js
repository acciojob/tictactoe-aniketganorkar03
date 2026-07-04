// DOM Element Selectors
const submitBtn = document.getElementById('submit');
const player1Input = document.getElementById('player-1');
const player2Input = document.getElementById('player-2');
const setupScreen = document.getElementById('setup-screen');
const gameScreen = document.getElementById('game-screen');
const messageDiv = document.querySelector('.message');
const cells = document.querySelectorAll('.cell');

let player1 = "";
let player2 = "";
let currentPlayer = "";
let currentSymbol = "x";
let gameActive = true;
let boardState = Array(9).fill("");

// Winning layouts map
const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6]             // Diagonals
];

// Start Game Event
submitBtn.addEventListener('click', () => {
  player1 = player1Input.value.trim() || "Player 1";
  player2 = player2Input.value.trim() || "Player 2";

  currentPlayer = player1;
  currentSymbol = "x";
  
  // Transition views
  setupScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
  
  updateMessage();
});

function updateMessage() {
  messageDiv.textContent = `${currentPlayer}, you're up`;
}

// Cell Click Management
cells.forEach((cell, index) => {
  cell.addEventListener('click', () => {
    if (!gameActive || boardState[index] !== "") return;

    // Update cell representation
    boardState[index] = currentSymbol;
    cell.textContent = currentSymbol;

    // Evaluate conditions
    if (checkWin()) {
      messageDiv.textContent = `${currentPlayer}, congratulations you won!`;
      gameActive = false;
      return;
    }

    if (boardState.every(cell => cell !== "")) {
      messageDiv.textContent = "It's a draw!";
      gameActive = false;
      return;
    }

    // Toggle player turns
    currentPlayer = (currentPlayer === player1) ? player2 : player1;
    currentSymbol = (currentSymbol === "x") ? "o" : "x";
    updateMessage();
  });
});

function checkWin() {
  return winningCombinations.some(combination => {
    const [a, b, c] = combination;
    if (boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
      // Color code row to purple on matching conditions
      cells[a].classList.add('won');
      cells[b].classList.add('won');
      cells[c].classList.add('won');
      return true;
    }
    return false;
  });
}
