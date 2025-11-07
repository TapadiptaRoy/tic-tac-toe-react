import React, { useState } from "react";
import Cell from "./Cell";
import PlayerInfo from "./PlayerInfo";
import "../styles/TicTacToe.css";
const TicTacToeUI = () => {
const winningCombinations = [
  [0, 1, 2], // rows
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6], // columns
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8], // diagonals
  [2, 4, 6],
];
const [scores, setScores] = useState({
  X: 0,
  O: 0,
});

const [isDraw,setIsDraw]=useState(false);
 
// checking for winner

const checkWinner = (board) => {
  for (let combo of winningCombinations) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      // setWinner(board[a]); // store the symbol ("X" or "O")
      setWinningCells(combo); // store the indices of the winning line
      return board[a];
    }
  }
  return null;
};


  const handleCellClick = (index) => {
  if (board[index] || winner || isDraw) return;

  const newBoard = [...board];
  newBoard[index] = currentPlayer.symbol;
  setBoard(newBoard);

  const isWin = checkWinner(newBoard);

  if (isWin) {
    setWinner(currentPlayer);
      setScores((prevScores) => ({
    ...prevScores,
    [currentPlayer.symbol]: prevScores[currentPlayer.symbol] + 1,
  }));
    return;
  }

  if (!newBoard.includes(null)) {
    setIsDraw(true);
    return;
  }

  setCurrentPlayer(currentPlayer.symbol === "X" ? player2 : player1);
};


  const [player1, setPlayer1] = useState({ name: "Player 1", symbol: "X" });
  const [player2, setPlayer2] = useState({ name: "Player 2", symbol: "O" });
  const [currentPlayer, setCurrentPlayer] = useState({ name: "Player 1", symbol: "X" });  // Who's turn in the game flow (this would be controlled by game logic)
  const [selectedPlayer, setSelectedPlayer] = useState("X");  // The player card manually selected by the user (persists until changed)
  const [board,setBoard]=useState(Array(9).fill(null));
  const [winner,setWinner]=useState(null);
  const[winningCells, setWinningCells]=useState([]);


  const handleNameChange = (player, newName) => {
    if (player === "player1") setPlayer1({ ...player1, name: newName });
    if (player === "player2") setPlayer2({ ...player2, name: newName });
  };

  const handleSelectPlayer = (symbol) => {
    // When user clicks a player card, mark it as selected
    setSelectedPlayer(symbol);
  };

  // Example: function to toggle current player (for demo/testing)
  // const toggleTurn = () => setCurrentPlayer((p) => (p === "X" ? "O" : "X"));
  const handleReset=()=>{
  setBoard(Array(9).fill(null));
  setWinner(null);
  setWinningCells([]);
  setIsDraw(false);
    setCurrentPlayer({name:"Player 1", symbol:"X"});
  };
  return (
    <div className="game-container">
      <h1 className="title">Tic Tac Toe</h1>

      <div className="game-layout">
       <div className="scoreboard">
  <div className="score">
     {player1.name} ({player1.symbol}) — {scores[player1.symbol]}
  </div>
  <div className="score">
     {player2.name} ({player2.symbol}) — {scores[player2.symbol]}
  </div>
</div>
 

        <div className="board" aria-label="tic-tac-toe-board">
          {board.map((cell, i) => (
  <Cell
    key={i}
    value={cell}
    onClick={() => handleCellClick(i)}
    isWinner={winningCells.includes(i)} // 🟢 new line
  />
))}

        </div>
        <PlayerInfo
          player1={player1}
          player2={player2}
          currentPlayer={currentPlayer}
          selectedPlayer={selectedPlayer}
          onNameChange={handleNameChange}
          onSelectPlayer={handleSelectPlayer}
        />
      </div>
          {winner && (
  <div className="winner-message">
    <h1> {winner.symbol === "X" ? player1.name : player2.name}  Wins!</h1>
  </div>
)}
{isDraw && (
  <div className="draw-message">
    <h1> It’s a Draw!</h1>
  </div>
)}

      <div className="controls">
        <button
  className="reset-scores-btn"
  onClick={() => setScores({ X: 0, O: 0 })}
>
  Reset Scores
</button>

        <button className="reset-btn" onClick={handleReset}>New Game</button>
        {/* <button className="toggle-btn" onClick={toggleTurn}>
          Toggle Turn (Demo)
        </button> */}
      </div>
    </div>
  );
};

export default TicTacToeUI;
