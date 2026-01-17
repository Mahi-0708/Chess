import "./TopBar.css";

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="logo">♟ Chess</div>
      <div className="user">
        Hello, {localStorage.getItem("username")}
      </div>
    </div>
  );
}
