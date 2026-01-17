import { useState } from "react";
import GameScreen from "../game/GameScreen";
import "./PlayOffline.css";
export default function PlayOffline({ onExit }) {
  const [p1, setP1] = useState("");
  const [p2, setP2] = useState("");
  const [whitePlayer, setWhitePlayer] = useState("P1");
  const [start, setStart] = useState(false);

  if (start) {
    return (
      <GameScreen
        mode="OFFLINE"
        playerNames={{
          white: whitePlayer === "P1" ? p1 : p2,
          black: whitePlayer === "P1" ? p2 : p1,
        }}
        onExit={onExit}
      />
    );
  }

  return (
    <div className="game-screen">
      <div className="controls-container">
        <h3>Play Offline (Friend)</h3>

        <input
          placeholder="Player 1 Name"
          value={p1}
          onChange={(e) => setP1(e.target.value)}
        />

        <input
          placeholder="Player 2 Name"
          value={p2}
          onChange={(e) => setP2(e.target.value)}
        />

        <h4>Who plays WHITE?</h4>

        <label>
          <input
            type="radio"
            name="white"
            checked={whitePlayer === "P1"}
            onChange={() => setWhitePlayer("P1")}
          />
          {p1 || "Player 1"}
        </label>

        <label>
          <input
            type="radio"
            name="white"
            checked={whitePlayer === "P2"}
            onChange={() => setWhitePlayer("P2")}
          />
          {p2 || "Player 2"}
        </label>

        <button
          className="control-btn primary"
          disabled={!p1 || !p2}
          onClick={() => setStart(true)}
        >
          Start Game
        </button>

        <button className="back-btn" onClick={onExit}>
          ⬅ Back
        </button>
      </div>
    </div>
  );
}
