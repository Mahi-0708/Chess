export default function OnlineFriendMenu({
  onCreate,
  onJoin,
  onExit,
}) {
  return (
    <div className="game-screen">
      <div className="controls-container">
        <h3>Play Online Friend</h3>

        <button
          className="control-btn primary"
          onClick={onCreate}
        >
          ➕ Create Room
        </button>

        <button
          className="control-btn secondary"
          onClick={onJoin}
        >
          🔑 Join Room
        </button>

        <button className="back-btn" onClick={onExit}>
          ← Back
        </button>
      </div>
    </div>
  );
}
