import Square from "./Square";
import { create } from "zustand";
import { combine } from "zustand/middleware";

const useGameStore = create(
  combine({ squares: Array(9).fill(null), xIsNext: true }, (set) => ({
    setSquares: (next) =>
      set((s) => ({
        squares: typeof next === "function" ? next(s.squares) : next,
      })),
    setXIsNext: (next) =>
      set((s) => ({
        xIsNext: typeof next === "function" ? next(s.xIsNext) : next,
      })),
  }))
);

export default function Board() {
  const { squares, xIsNext } = useGameStore();
  const { setSquares, setXIsNext } = useGameStore();
  const winner = calculateWinner(squares);
  const turns = calculateTurns(squares);
  const player = xIsNext ? "X" : "O";
  const status = calculateStatus(winner, turns, player);

  function handleClick(i) {
    if (squares[i] || winner) return; // squares/winner come from selector, so fresh
    const nextSquares = squares.slice();
    nextSquares[i] = player;
    setSquares(nextSquares); // triggers re-render
    setXIsNext(!xIsNext);
  }

  function reset() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  return (
    <div className="game-wrapper">
      <div
        className={`status ${
          winner ? (winner === "X" ? "x" : "o") : !turns ? "draw" : ""
        }`}
      >
        {status}
      </div>

      <div className="board-grid">
        {squares.map((val, idx) => (
          <Square key={idx} value={val} onClick={() => handleClick(idx)} />
        ))}
      </div>

      <button className="reset" onClick={reset}>
        New Game
      </button>
    </div>
  );
}

/* ---------- helpers ---------- */
function calculateWinner(s) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (const [a, b, c] of lines) {
    if (s[a] && s[a] === s[b] && s[a] === s[c]) return s[a];
  }
  return null;
}
function calculateTurns(s) {
  return s.filter((v) => !v).length;
}
function calculateStatus(w, t, p) {
  if (w) return `Winner ${w}`;
  if (!t) return "Draw";
  return `Next player: ${p}`;
}
