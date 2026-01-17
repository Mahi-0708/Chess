import { useEffect, useState } from "react";
import ChessBoard from "../chess/ChessBoard";
import "./GameScreen.css";
import { getGame } from "../services/gameApi";

/* ===== EXTENSION: CHESS NOTATION ===== */
const files = ["a","b","c","d","e","f","g","h"];
const toChess = (pos) => {
  const [r, c] = pos.split(",").map(Number);
  return `${files[c]}${8 - r}`;
};

export default function GameScreen({
  onExit,
  mode = "BOT",
  playerNames,

  /* ===== ONLINE EXTENSION (ADDED) ===== */
  gameCode,
  playerColorOnline,
}) {
  const [playerColor, setPlayerColor] = useState(null);
  const [activeTab, setActiveTab] = useState("MOVES");
  const [moveList, setMoveList] = useState([]);

  /* ===== ONLINE MOVES (ADDED) ===== */
  const [remoteMoves, setRemoteMoves] = useState([]);

  /* ===== GAME ACTIVE GUARD ===== */
  useEffect(() => {
    localStorage.setItem("inGame", "true");

    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue =
        "You are in an active game. Please resign before leaving.";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  /* =====================================================
     ✅ ONLINE GAME POLLING (ONLY ADDITION)
     ===================================================== */
  useEffect(() => {
    if (mode !== "ONLINE" || !gameCode) return;

    const interval = setInterval(async () => {
      try {
        const game = await getGame(gameCode);

        if (game.moves) {
          setRemoteMoves(game.moves);
          setMoveList(game.moves);
        }
      } catch (e) {
        console.error("Failed to sync online game");
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [mode, gameCode]);

  const handleExit = () => {
    const confirmLeave = window.confirm(
      "You are in an active game.\nLeaving will resign the game.\n\nDo you want to continue?"
    );

    if (confirmLeave) {
      localStorage.removeItem("inGame");
      onExit();
    }
  };

  /* ===== BOT COLOR SELECTION ONLY ===== */
  if (mode === "BOT" && !playerColor) {
    return (
      <div className="game-screen modern-bg">
        <div className="controls-container">
          <h3>Choose Side</h3>

          <button
            className="control-btn primary"
            onClick={() => setPlayerColor("WHITE")}
          >
            Play as WHITE
          </button>

          <button
            className="control-btn secondary"
            onClick={() => setPlayerColor("BLACK")}
          >
            Play as BLACK
          </button>

          <hr />

          <button className="back-btn" onClick={handleExit}>
            ⬅ Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="game-screen modern-bg">
      <div className="board-container">

        {/* ===== PLAYER HEADER ===== */}

        {/* OFFLINE FRIEND */}
        {mode === "OFFLINE" && playerNames && (
          <div className="player-header">
            <div className="player white">
              ♔ White: <strong>{playerNames.white}</strong>
            </div>
            <div className="player black">
              ♚ Black: <strong>{playerNames.black}</strong>
            </div>
          </div>
        )}

        {/* BOT */}
        {mode === "BOT" && (
          <div className="player-header">
            <div className="player white">
              ♔ White:{" "}
              <strong>
                {playerColor === "WHITE" ? "You" : "Computer"}
              </strong>
            </div>
            <div className="player black">
              ♚ Black:{" "}
              <strong>
                {playerColor === "BLACK" ? "You" : "Computer"}
              </strong>
            </div>
          </div>
        )}

        {/* ONLINE FRIEND */}
        {mode === "ONLINE" && playerNames && (
          <div className="player-header">
            <div className="player white">
              ♔ White: <strong>{playerNames.white}</strong>
            </div>
            <div className="player black">
              ♚ Black: <strong>{playerNames.black}</strong>
            </div>
          </div>
        )}

        <ChessBoard
          mode={mode}
          playerColor={
            mode === "ONLINE" ? playerColorOnline : playerColor
          }
          playerNames={playerNames}

          /* ===== ONLINE EXTENSION (REAL SYNC) ===== */
          remoteMoves={remoteMoves}

          onMove={(move) =>
            setMoveList((prev) => [...prev, move])
          }
        />
      </div>

      <div className="controls-container">
        <h3>Game Controls</h3>

        <div className="tab-buttons">
          <button onClick={() => setActiveTab("MOVES")}>
            Moves
          </button>
          <button onClick={() => setActiveTab("HISTORY")}>
            Game History
          </button>
        </div>

        {activeTab === "MOVES" && (
          <div className="move-list">
            {moveList.length === 0 && <p>No moves yet</p>}
            {moveList.map((m, i) => (
              <div key={i}>
                {i + 1}. {m.turn}: {toChess(m.from)} → {toChess(m.to)}
              </div>
            ))}
          </div>
        )}

        {activeTab === "HISTORY" && (
          <div className="move-list">
            {(JSON.parse(localStorage.getItem("gameHistory")) || []).map(
              (g, i) => (
                <div key={i}>
                  {g.date} | {g.mode} | {g.players} | Winner: {g.winner}
                </div>
              )
            )}
          </div>
        )}

        <hr />

        <button
          className="control-btn danger"
          onClick={() => {
            const confirm = window.confirm(
              "You are resigning the game.\nOpponent will win.\n\nContinue?"
            );
            if (!confirm) return;

            localStorage.removeItem("inGame");
            onExit();
          }}
        >
          Resign
        </button>

        <button className="back-btn" onClick={handleExit}>
          ⬅ Back to Home
        </button>
      </div>
    </div>
  );
}
