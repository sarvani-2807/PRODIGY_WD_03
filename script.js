// script.js

let currentPlayer = "X";
let gameState = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const winningConditions = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

function makeMove(cell, index) {

  if (gameState[index] !== "" || !gameActive) {
    return;
  }

  gameState[index] = currentPlayer;
  cell.innerText = currentPlayer;

  checkWinner();

  currentPlayer = currentPlayer === "X" ? "O" : "X";

  if (gameActive) {
    document.getElementById("status").innerText =
      `Player ${currentPlayer}'s Turn`;
  }
}

function checkWinner() {

  for (let condition of winningConditions) {

    let [a, b, c] = condition;

    if (
      gameState[a] &&
      gameState[a] === gameState[b] &&
      gameState[a] === gameState[c]
    ) {
      document.getElementById("status").innerText =
        `Player ${gameState[a]} Wins! 🎉`;

      gameActive = false;
      return;
    }
  }

  if (!gameState.includes("")) {
    document.getElementById("status").innerText = "It's a Draw!";
    gameActive = false;
  }
}

function restartGame() {

  currentPlayer = "X";
  gameState = ["", "", "", "", "", "", "", "", ""];
  gameActive = true;

  document.getElementById("status").innerText =
    "Player X's Turn";

  document.querySelectorAll(".cell").forEach(cell => {
    cell.innerText = "";
  });
}