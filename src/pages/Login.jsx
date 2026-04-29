import { useState } from "react";
import { login } from "../services/api";

export default function Login({ setToken }) {
  const [username, setUsername] = useState("");

  const handleLogin = async () => {
    try {
      const res = await login(username);
      localStorage.setItem("token", res.data.accessToken);
      setToken(res.data.accessToken);
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>
      <input
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}