import React, { useState, useEffect } from "react";

const WINNING_COMBINATIONS = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

export default function TicTacToeApp() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [turn, setTurn] = useState("X");
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });
  const [winner, setWinner] = useState(null);

  useEffect(() => {
    const checkWinner = () => {
      for (const [a,b,c] of WINNING_COMBINATIONS) {
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
          return board[a];
        }
      }
      return null;
    };

    const w = checkWinner();
    if (w) {
      setWinner(w);
      setScores(prev => ({ ...prev, [w]: prev[w] + 1 }));
    } else if (board.every(cell => cell !== null)) {
      setWinner("draw");
      setScores(prev => ({ ...prev, draws: prev.draws + 1 }));
    } else {
      setWinner(null);
    }
  }, [board]);

  const handleClick = (index) => {
    if (board[index] || winner) return;
    const newBoard = [...board];
    newBoard[index] = turn;
    setBoard(newBoard);
    setTurn(turn === "X" ? "O" : "X");
  };

  const restartRound = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setTurn("X");
  };

  const resetAll = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setTurn("X");
    setScores({ X: 0, O: 0, draws: 0 });
  };

  return (
    <div style={{
      backgroundColor: "#e07a7a",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Arial, sans-serif",
      padding: 20,
    }}>
      <div style={{
        backgroundColor: "white",
        borderRadius: 10,
        padding: 30,
        width: 360,
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}>
        <h2 style={{ fontWeight: "bold", marginBottom: 10 }}>Tic-Tac-Toe</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: 15, marginBottom: 10 }}>
          <div style={{
            backgroundColor: "#fee2e2",
            borderRadius: "50%",
            width: 50,
            height: 50,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#b91c1c",
            fontWeight: "bold",
            fontSize: 16,
            userSelect: "none",
          }}>
            X: {scores.X}
          </div>
          <div style={{
            backgroundColor: "#dbeafe",
            borderRadius: "50%",
            width: 50,
            height: 50,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#2563eb",
            fontWeight: "bold",
            fontSize: 16,
            userSelect: "none",
          }}>
            Draws: {scores.draws}
          </div>
          <div style={{
            backgroundColor: "#dbeafe",
            borderRadius: "50%",
            width: 50,
            height: 50,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#2563eb",
            fontWeight: "bold",
            fontSize: 16,
            userSelect: "none",
          }}>
            O: {scores.O}
          </div>
        </div>

        <div style={{ marginBottom: 10, fontWeight: "bold" }}>
          {winner === "draw" ? "Winner: Draw" : winner ? `Winner: ${winner}` : `Turn: ${turn}`}
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 10,
          marginBottom: 20,
        }}>
          {board.map((cell, idx) => {
            const isWinningCell = winner && winner !== "draw" && WINNING_COMBINATIONS.some(combo =>
              combo.includes(idx) && combo.every(i => board[i] === winner)
            );
            return (
              <button
                key={idx}
                onClick={() => handleClick(idx)}
                disabled={!!cell || !!winner}
                style={{
                  width: 80,
                  height: 80,
                  fontSize: 24,
                  fontWeight: "bold",
                  cursor: cell || winner ? "default" : "pointer",
                  borderRadius: 8,
                  border: isWinningCell ? "3px solid #22c55e" : "1px solid #ccc",
                  backgroundColor: "white",
                  color: cell === "X" ? "#22c55e" : "#000",
                  userSelect: "none",
                }}
              >
                {cell ? cell.toLowerCase() : ""}
              </button>
            );
          })}
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
          <button
            onClick={restartRound}
            style={{
              backgroundColor: "#2563eb",
              color: "white",
              border: "none",
              padding: "8px 16px",
              borderRadius: 6,
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Restart Round
          </button>
          <button
            onClick={resetAll}
            style={{
              backgroundColor: "white",
              border: "1px solid #ccc",
              padding: "8px 16px",
              borderRadius: 6,
              cursor: "pointer",
            }}
          >
            Reset All
          </button>
        </div>
      </div>
    </div>
  );
}
