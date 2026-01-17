import "./SideBar.css";

export default function SideBar({ onPlayClick, onToggleTheme, onLogout }) {
  return (
    <div className="sidebar">
      <div className="side-item" onClick={onPlayClick}>♟ Play</div>
      <div className="side-item" onClick={onToggleTheme}>☀ Light UI</div>
      <div className="side-item">⚙ Settings</div>
      <div className="side-item" onClick={onLogout}>🚪 Logout</div>
    </div>
  );
}
