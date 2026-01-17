import { useState } from "react";
import "./HomeDashboard.css";

export default function HomeDashboard({ onGameStart }) {
  const [showOptions, setShowOptions] = useState(false);
  const [showFriendOptions, setShowFriendOptions] = useState(false);

  return (
    <div className="home-content">
      {/* LEFT IMAGE */}
      <div className="home-left">
        <img src="\chessboard.webp" alt="Chess Board" />
      </div>

      {/* RIGHT CARD */}
      <div className="home-right">
        <div className="card">
          <h3>New Game</h3>

          {/* STEP 1 */}
          {!showOptions && (
            <button
              className="green-btn"
              onClick={() => setShowOptions(true)}
            >
              ▶ Start New Game
            </button>
          )}

          {/* STEP 2 */}
          {showOptions && !showFriendOptions && (
            <>
              <button
                className="green-btn"
                onClick={() => onGameStart({ type: "BOT" })}
              >
                ▶ Play with Computer
              </button>

              <button
                className="brown-btn"
                onClick={() => setShowFriendOptions(true)}
              >
                🤝 Play with Friend
              </button>
            </>
          )}

          {/* STEP 3 */}
          {showFriendOptions && (
            <>
              <button
                className="green-btn"
                onClick={() =>
                  onGameStart({ type: "OFFLINE_FRIEND" })
                }
              >
                👥 Play Offline Friend
              </button>

              <button
                className="brown-btn"
                onClick={() =>
                  onGameStart({ type: "ONLINE_FRIEND" })
                }
              >
                🌐 Play Online Friend
              </button>

              <button
                className="back-btn"
                onClick={() => setShowFriendOptions(false)}
              >
                ⬅ Back
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
