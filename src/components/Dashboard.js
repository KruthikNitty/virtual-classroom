import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale);

const Dashboard = () => {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const snap = await getDocs(collection(db, "participation"));
        const labels = [];
        const counts = [];
        snap.forEach((doc) => {
          labels.push(doc.id);
          counts.push(doc.data().count);
        });

        if (labels.length > 0) {
          setData({
            labels,
            datasets: [
              {
                label: "Participation",
                data: counts,
                backgroundColor: "rgba(75, 192, 192, 0.6)",
              },
            ],
          });
        } else {
          setData(null);
        }
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      }
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Welcome to Your Virtual Classroom</h1>
      <p>Select a tool to get started:</p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          margin: "30px 0",
        }}
      >
        <button onClick={() => navigate("/video")} style={buttonStyle}>
          🎥 Video Room
        </button>
        <button onClick={() => navigate("/whiteboard")} style={buttonStyle}>
          🧑‍🎨 Whiteboard
        </button>
        <button onClick={() => navigate("/chat")} style={buttonStyle}>
          💬 Chat
        </button>
        <button onClick={() => navigate("/room")} style={buttonStyle}>
  🚀 Enter Live Classroom
</button>
      </div>

      <h2>Participation Overview</h2>
      {data ? (
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <Bar data={data} />
        </div>
      ) : (
        <p>No participation data yet</p>
      )}
    </div>
  );
};

const buttonStyle = {
  padding: "12px 24px",
  fontSize: "16px",
  borderRadius: "8px",
  border: "none",
  backgroundColor: "#4CAF50",
  color: "white",
  cursor: "pointer",
};

export default Dashboard;
