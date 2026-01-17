import { useEffect, useState } from "react";
import { getGame } from "../services/gameApi";
import GameScreen from "../game/GameScreen";

export default function WaitingRoom({ game: initialGame, onExit }) {
  const [game, setGame] = useState(initialGame);

  useEffect(() => {
    const interval = setInterval(async () => {
      const updatedGame = await getGame(game.code);
      setGame(updatedGame);
    }, 2000);

    return () => clearInterval(interval);
  }, [game.code]);

  // ✅ WHEN GAME STARTS → ONLINE BOARD
  if (game.status === "STARTED") {
    return (
      <GameScreen
        mode="ONLINE"
        gameCode={game.code}
        playerColor={game.yourColor}   // WHITE or BLACK (from backend)
        playerNames={{
          white: game.whitePlayer,
          black: game.blackPlayer,
        }}
        onExit={onExit}
      />
    );
  }

  return (
    <div className="game-screen">
      <div className="controls-container">
        <h3>Online Game</h3>

        <p>
          <strong>Game Code:</strong> {game.code}
        </p>

        <p>Status: {game.status}</p>
        <p>Waiting for opponent…</p>

        <button className="back-btn" onClick={onExit}>
          ⬅ Cancel
        </button>
      </div>
    </div>
  );
}
