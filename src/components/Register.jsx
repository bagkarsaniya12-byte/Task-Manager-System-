import React, { useState } from "react";

const Register = ({ onRegister }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    const users = JSON.parse(localStorage.getItem("users")) || {};

    if (users[username]) {
      alert("User already exists");
      return;
    }

    users[username] = password;
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registered successfully! Please login.");
    onRegister();
  };

  return (
    <div>
      <h2>Register</h2>
      <input
        type="text"
        placeholder="Create username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Create password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleRegister}>Register</button>
    </div>
  );
};

export default Register;
