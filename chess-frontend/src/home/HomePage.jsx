import { useState } from "react";
import TopBar from "../layout/TopBar";
import SideBar from "../layout/SideBar";
import HomeCard from "./HomeCard";
import "./home.css";

export default function HomePage({ onLogout }) {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "app dark" : "app"}>
      <TopBar />
      <div className="main">
        <SideBar
          dark={dark}
          toggleTheme={() => setDark(!dark)}
          onLogout={onLogout}
        />
        <HomeCard />
      </div>
    </div>
  );
}
