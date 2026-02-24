import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login() {
  const [role, setRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!role || !username || !password) {
      alert("Please fill all fields");
      return;
    }

    // Simple role-based navigation
    navigate(`/${role}`);
  };

  return (
    <div className="login-container">
      <h1>FoodLink Platform</h1>
      <h3>Reduce Food Waste & Improve Food Security</h3>

      <form onSubmit={handleLogin} className="login-box">
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="">Select Role</option>
          <option value="admin">Admin</option>
          <option value="donor">Donor</option>
          <option value="recipient">Recipient</option>
          <option value="analyst">Data Analyst</option>
        </select>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;