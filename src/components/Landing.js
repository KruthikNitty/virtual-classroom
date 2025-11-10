import React from "react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        textAlign: "center",
        padding: "50px",
        background: "#f0f4f8",
        height: "100vh",
      }}
    >
      <h1>Welcome to Virtual Classroom</h1>
      <p>Collaborate, Learn, and Grow Together</p>
      <button onClick={() => navigate("/auth")}>Get Started</button>
    </div>
  );
};

export default Landing;
