import React from "react";
import "../styles/PlayerInfo.css";

const PlayerInfo = ({
  player1,
  player2,
  currentPlayer,
  selectedPlayer,
  onNameChange,
  onSelectPlayer,
}) => {
  return (
    
    <div className="player-info-container" role="region" aria-label="player-info">
      <div
        className={`player-card ${
          selectedPlayer === "X" ? "selected" : ""
        } ${currentPlayer === "X" ? "active-turn" : ""}`}
        onClick={() => onSelectPlayer("X")}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") onSelectPlayer("X");
        }}
        role="button"
        aria-pressed={selectedPlayer === "X"}
      >
        <div className="player-left">
          <input
            type="text"
            className="player-name"
            value={player1.name}
            onChange={(e) => onNameChange("player1", e.target.value)}
            aria-label="Player 1 name"
          />
          {/* <div className="player-sub">({player1.symbol})</div> */}
        </div>

        <div className="player-symbol">✖️</div>
      </div>

      <div
        className={`player-card ${
          selectedPlayer === "O" ? "selected" : ""
        } ${currentPlayer === "O" ? "active-turn" : ""}`}
        onClick={() => onSelectPlayer("O")}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") onSelectPlayer("O");
        }}
        role="button"
        aria-pressed={selectedPlayer === "O"}
      >
        <div className="player-left">
          <input
            type="text"
            className="player-name"
            value={player2.name}
            onChange={(e) => onNameChange("player2", e.target.value)}
            aria-label="Player 2 name"
          />
          {/* <div className="player-sub">({player2.symbol})</div> */}
        </div>
          
        <div className="player-symbol">⭕</div>
      </div>
    </div>
  );
};

export default PlayerInfo;
