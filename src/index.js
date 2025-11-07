import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/TicTacToe.css"; // global styling (optional but good to include)
import "./styles/Cell.css";      // ensure cell styles apply globally too

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
