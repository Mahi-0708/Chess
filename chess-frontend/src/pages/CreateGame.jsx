import { createGame } from "../services/gameApi";

export default function CreateGame({ onGameCreated }) {
  const handleCreate = async () => {
    try {
      const game = await createGame();
      onGameCreated(game);
    } catch {
      alert("Failed to create game");
    }
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <button onClick={handleCreate}>Create Game</button>
    </div>
  );
}
