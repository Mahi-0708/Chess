import { useState } from "react";
import { joinGame } from "../services/gameApi";

export default function JoinGame({ onGameJoined, onExit }) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleJoin = async () => {
    try {
      setLoading(true);
      const game = await joinGame(code);
      onGameJoined(game); // ✅ move to waiting room
    } catch {
      alert("Invalid game code");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="game-screen">
      <div className="controls-container">
        <h3>Join Online Game</h3>

        <input
          placeholder="Enter Game Code"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
        />

        <button
          className="control-btn primary"
          disabled={!code || loading}
          onClick={handleJoin}
        >
          {loading ? "Joining..." : "Join Game"}
        </button>

        <button className="back-btn" onClick={onExit}>
          ⬅ Back
        </button>
      </div>
    </div>
  );
}
