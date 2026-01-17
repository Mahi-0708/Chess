export default function GameControls({ onExit }) {
  return (
    <div>
      <h3>Game Controls</h3>

      <button style={btn}>Start New Game</button>
      <button style={btn}>Offer Draw</button>
      <button style={{ ...btn, background: "#e53935" }}>
        Resign
      </button>

      <hr />

      <button onClick={onExit}>Back to Home</button>
    </div>
  );
}

const btn = {
  display: "block",
  width: "180px",
  padding: "10px",
  marginBottom: "10px",
  background: "#5c6bc0",
  color: "white",
  border: "none",
  cursor: "pointer",
};
