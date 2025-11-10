import React, { useState } from "react";
import { auth } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import "../App.css";

const AuthGateway = () => {
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, loginEmail, loginPassword);
      alert("Login successful");
      navigate("/dashboard");
    } catch (err) {
      alert("Login failed: " + err.message);
    }
  };

  const signup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, signupEmail, signupPassword);
      alert("Signup successful! You can now login.");
      setSignupEmail("");
      setSignupPassword("");
    } catch (err) {
      alert("Signup failed: " + err.message);
    }
  };

  return (
    <div
      className="auth-container"
      style={{ background: "#e0f7fa", padding: "40px" }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Join the Virtual Classroom
      </h1>
      <div style={gatewayStyle}>
        {/* Login Box */}
        <div className="auth-box" style={{ backgroundColor: "#ffffff" }}>
          <h2>Login</h2>
          <input
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            placeholder="Email"
          />
          <input
            type="password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
            placeholder="Password"
          />
          <button onClick={login}>Login</button>
        </div>

        {/* Signup Box */}
        <div className="auth-box" style={{ backgroundColor: "#ffffff" }}>
          <h2>Sign Up</h2>
          <input
            value={signupEmail}
            onChange={(e) => setSignupEmail(e.target.value)}
            placeholder="Email"
          />
          <input
            type="password"
            value={signupPassword}
            onChange={(e) => setSignupPassword(e.target.value)}
            placeholder="Password"
          />
          <button onClick={signup}>Create Account</button>
        </div>
      </div>
    </div>
  );
};

const gatewayStyle = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "40px",
};

export default AuthGateway;
