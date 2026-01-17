import { useState } from "react";
import { signup } from "../services/api";
import "../styles/auth.css";

export default function Signup({ goLogin }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async () => {
    try {
      await signup(username, email, password);
      alert("Signup successful! Please login.");
      goLogin();
    } catch {
      setError("Signup failed");
    }
  };

  return (
    <div className="auth-bg">
      <div className="auth-container">
        <h2>Signup</h2>

        {error && <p className="error">{error}</p>}

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleSignup}>Sign up</button>

        <div className="switch" onClick={goLogin}>
          Already have an account? Login
        </div>
      </div>
    </div>
  );
}
