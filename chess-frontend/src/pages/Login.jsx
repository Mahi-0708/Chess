import { useEffect, useState } from "react";
import { login, googleLogin } from "../services/api";
import "../styles/auth.css";

export default function Login({ onLogin, goSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    /* global google */
    google.accounts.id.initialize({
      client_id: "1059193336714-9figh9fpsi3tevksdah9lfampjmtr121.apps.googleusercontent.com",
      callback: handleGoogleResponse,
    });

    google.accounts.id.renderButton(
      document.getElementById("googleBtn"),
      { theme: "outline", size: "large", width: "100%" }
    );
  }, []);

  // ---------- NORMAL LOGIN ----------
  const handleLogin = async () => {
    try {
      const data = await login(email, password);

      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.username);

      onLogin();
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  // ---------- GOOGLE LOGIN ----------
  const handleGoogleResponse = async (response) => {
    try {
      const data = await googleLogin(response.credential);

      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.username);

      onLogin();
    } catch {
      setError("Google login failed");
    }
  };

  return (
    <div className="auth-bg">
      <div className="auth-container">
        <h2>Login</h2>

        {error && <p className="error">{error}</p>}

        <input
          type="email"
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

        <button onClick={handleLogin}>Login</button>

        <div id="googleBtn" className="google-btn"></div>

        <div className="switch" onClick={goSignup}>
          Don’t have an account? Signup
        </div>
      </div>
    </div>
  );
}
