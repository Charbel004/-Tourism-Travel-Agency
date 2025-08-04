

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthScreen = ({ handleLogin }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [userFirstName, setUserFirstName] = useState("");
  const [userNumber, setUserNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null);
  const [isRegistering, setIsRegistering] = useState(false); // Register/Login State Switch

  // Fetch Request
  const handleAuth = async (e) => {
    e.preventDefault();
    setError(null);
    // Password Match Verification
    if (isRegistering && password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const endpoint = isRegistering ? "http://localhost:5000/register" : "http://localhost:5000/login";
      const requestBody = isRegistering
        ? { username, userFirstName, userNumber, password }
        : { username, password };
        // console.log(requestBody);
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || (isRegistering ? "Registration failed" : "Login failed"));
      }

      handleLogin(data.user);
      localStorage.setItem("user", JSON.stringify(data.user));
      alert(isRegistering ? "Registration successful!" : "Login successful!");
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", backgroundColor: "#AEAEB4" }}>
      <div style={{ width: "24rem", padding: "1.5rem", borderRadius: "1rem", boxShadow: "0 8px 16px rgba(0, 0, 0, 0.3)", backgroundColor: "#fff" }}>
        <h1 style={{ fontSize: "1.25rem", fontWeight: "bold", marginBottom: "1rem", textAlign: "center" }}>
          {isRegistering ? "Register" : "Login"}
        </h1>
        {error && <p style={{ color: "#ef4444", textAlign: "center", marginBottom: "1rem" }}>{error}</p>}

        <form onSubmit={handleAuth}>
          <div style={{ marginBottom: "1rem" }}>
            <label>Username</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required style={{ width: "100%", padding: "0.5rem", borderRadius: "0.375rem", border: "1px solid #d1d5db" }} />
          </div>
          {isRegistering && (
            <>
              <div style={{ marginBottom: "1rem" }}>
                <label> First Name</label>
                <input type="text" value={userFirstName} onChange={(e) => setUserFirstName(e.target.value)} required style={{ width: "100%", padding: "0.5rem", borderRadius: "0.375rem", border: "1px solid #d1d5db" }} />
              </div>
              <div style={{ marginBottom: "1rem" }}>
                <label>Phone Number</label>
                <input type="text" value={userNumber} onChange={(e) => setUserNumber(e.target.value)} required style={{ width: "100%", padding: "0.5rem", borderRadius: "0.375rem", border: "1px solid #d1d5db" }} />
              </div>
            </>
          )}
          <div style={{ marginBottom: "1rem" }}>
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: "100%", padding: "0.5rem", borderRadius: "0.375rem", border: "1px solid #d1d5db" }} />
          </div>
          {isRegistering && (
            <div style={{ marginBottom: "1rem" }}>
              <label>Confirm Password</label>
              <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required style={{ width: "100%", padding: "0.5rem", borderRadius: "0.375rem", border: "1px solid #d1d5db" }} />
            </div>
          )}
          <button type="submit" style={{ width: "100%", padding: "0.75rem", borderRadius: "0.375rem", backgroundColor: "#3b82f6", color: "#fff", fontWeight: "bold", textAlign: "center", cursor: "pointer", border: "none" }}>
            {isRegistering ? "Register" : "Login"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "1rem" }}>
          {isRegistering ? "Already have an account?" : "Don't have an account?"}{" "}
          <span onClick={() => setIsRegistering(!isRegistering)} style={{ color: "#3b82f6", cursor: "pointer" }}>
            {isRegistering ? "Login here" : "Register here"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default AuthScreen;

