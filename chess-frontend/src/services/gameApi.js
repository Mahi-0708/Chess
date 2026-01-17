const BASE_URL = "http://localhost:8080";

const authHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

// CREATE GAME
export async function createGame() {
  const res = await fetch(`${BASE_URL}/game/create`, {
    method: "POST",
    headers: authHeader(),
  });

  if (!res.ok) throw new Error("Failed to create game");
  return res.json();
}

// JOIN GAME
export async function joinGame(code) {
  const res = await fetch(`${BASE_URL}/game/join/${code}`, {
    method: "POST",
    headers: authHeader(),
  });

  if (!res.ok) throw new Error("Failed to join game");
  return res.json();
}

// GET GAME
export async function getGame(code) {
  const res = await fetch(`${BASE_URL}/game/${code}`, {
    headers: authHeader(),
  });

  if (!res.ok) throw new Error("Failed to get game");
  return res.json();
}

// ✅ MAKE MOVE (ONLINE)
export async function makeMove(code, move) {
  const res = await fetch(`${BASE_URL}/game/${code}/move`, {
    method: "POST",
    headers: {
      ...authHeader(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(move),
  });

  if (!res.ok) throw new Error("Move failed");
  return res.json();
}
