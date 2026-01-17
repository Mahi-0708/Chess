import { useState } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const [authPage, setAuthPage] = useState("login"); // login | signup

  // ---------- IF LOGGED IN ----------
  if (loggedIn) {
    return (
      <Home
        onLogout={() => {
          localStorage.clear();
          setLoggedIn(false);
          setAuthPage("login");
        }}
      />
    );
  }

  // ---------- AUTH PAGES ----------
  return authPage === "login" ? (
    <Login
      onLogin={() => setLoggedIn(true)}
      goSignup={() => setAuthPage("signup")}
    />
  ) : (
    <Signup goLogin={() => setAuthPage("login")} />
  );
}
