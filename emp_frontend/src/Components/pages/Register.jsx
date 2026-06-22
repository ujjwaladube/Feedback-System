import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import css from "../CSS/style.css";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:8082/api/auth/register",
        { name, email: email.trim().toLowerCase(), password},
        { headers: { "Content-Type": "application/json" } }
      );

      alert("Registration successful, please login!");
      navigate("/login");
    } catch (err) {
      console.error("REGISTRATION ERROR →", err);
      alert(err.response?.data || "Registration failed");
    }
  };

  return (
    <div className="container">
      <h2>Register</h2>

      <form className="form" onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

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

        <input
          type="confirm password"
          placeholder="confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <button type="submit">Register</button>
      </form>

      <p className="register-footer">
        Already have an account? <Link to="/">Login here</Link>
      </p>
    </div>
  );
}

export default Register;

