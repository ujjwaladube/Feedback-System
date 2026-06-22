import React, { useState } from "react";
import axios from "axios";
import CSS from "../CSS/style.css";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:8082/api/auth/login",
        { email: email.trim().toLowerCase(), password },
        { headers: { "Content-Type": "application/json" } }
      );


      if(email && password){
        alert("Login successful!");
        navigate("/feedback");
      } else{
        alert("Please fill all fields");
      }
  
    } catch (err) {
      console.error("LOGIN ERROR →", err);
      setError(
        err.response?.data?.message || err.response?.data || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>

      {error && <p className="error">{error}</p>}

      <form className="form" onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging" : "Login"}
        </button>
      </form>

      <p className="login-footer">
        New user? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
}

export default Login;
