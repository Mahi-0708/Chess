import { useState } from "react";
import TopBar from "../layout/TopBar";
import SideBar from "../layout/SideBar";
import HomeDashboard from "../home/HomeDashboard";
import WaitingRoom from "./WaitingRoom";
import GameScreen from "../game/GameScreen";
import PlayOffline from "../pages/PlayOffline";
import CreateGame from "./CreateGame";
import JoinGame from "./JoinGame";

/* INLINE MENU */
function OnlineFriendMenu({ onCreate, onJoin, onExit }) {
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
          ⬅ Back
        </button>
      </div>
    </div>
  );
}

export default function Home({ onLogout }) {
  const [game, setGame] = useState(null);
  const [dark, setDark] = useState(true);

  /* BOT */
  if (game?.type === "BOT") {
    return (
      <GameScreen
        mode="BOT"
        onExit={() => setGame(null)}
      />
    );
  }

  /* OFFLINE FRIEND */
  if (game?.type === "OFFLINE_FRIEND") {
    return (
      <PlayOffline
        onExit={() => setGame(null)}
      />
    );
  }

  /* ONLINE MENU */
  if (game?.type === "ONLINE_FRIEND") {
    return (
      <OnlineFriendMenu
        onCreate={() => setGame({ type: "CREATE_ROOM" })}
        onJoin={() => setGame({ type: "JOIN_ROOM" })}
        onExit={() => setGame(null)}
      />
    );
  }

  /* CREATE ROOM */
  if (game?.type === "CREATE_ROOM") {
    return (
      <CreateGame
        onGameCreated={(createdGame) =>
          setGame({
            type: "WAITING",
            game: createdGame,
          })
        }
      />
    );
  }

  /* JOIN ROOM */
  if (game?.type === "JOIN_ROOM") {
    return (
      <JoinGame
        onGameJoined={(joinedGame) =>
          setGame({
            type: "WAITING",
            game: joinedGame,
          })
        }
        onExit={() => setGame(null)}
      />
    );
  }

  /* WAITING ROOM */
  if (game?.type === "WAITING") {
    return (
      <WaitingRoom
        game={game.game}
        onExit={() => setGame(null)}
      />
    );
  }

  /* HOME */
  return (
    <div style={{ background: dark ? "#f5f5f5" : "#fff" }}>
      <TopBar />

      <div style={{ display: "flex" }}>
        <SideBar
          onPlayClick={() => setGame(null)}
          onToggleTheme={() => setDark(!dark)}
          onLogout={onLogout}
        />

        <HomeDashboard onGameStart={setGame} />
      </div>
    </div>
  );
}
