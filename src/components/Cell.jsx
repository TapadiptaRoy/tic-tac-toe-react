import React from "react";
import "../styles/Cell.css";

const Cell = ({ value, onClick, isWinner }) => {
  return (
    <div
      className={`cell ${isWinner ? "winner-cell" : ""}`}
      onClick={onClick}
    >
      {value}
    </div>
  );
};


export default Cell;
