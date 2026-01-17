const BASE_URL = "http://localhost:8080";

// ---------- GOOGLE LOGIN ----------
export async function googleLogin(googleToken) {
  const res = await fetch(`${BASE_URL}/auth/google`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ token: googleToken }),
  });

  if (!res.ok) {
    throw new Error("Google login failed");
  }

  return res.json();
}

// ---------- NORMAL LOGIN ----------
export async function login(email, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  return res.json();
}

// ---------- SIGNUP ----------
export async function signup(username, email, password) {
  const res = await fetch(`${BASE_URL}/auth/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, email, password }),
  });

  return res.text();
}

// ---------- AUTH HEADER ----------
export function authHeader() {
  const token = localStorage.getItem("token");
  return {
    Authorization: `Bearer ${token}`,
  };
}
