import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

const Chat = () => {
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "messages"), orderBy("timestamp"));
    const unsub = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(msgs);
    });
    return () => unsub();
  }, []);

  const sendMessage = async () => {
    if (text.trim() === "") return;
    try {
      await addDoc(collection(db, "messages"), {
        text,
        timestamp: serverTimestamp(),
      });
      setText("");
    } catch (err) {
      console.error("Error sending message:", err);
    }
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ textAlign: "center", marginBottom: "10px" }}>💬 Chat</h2>
      <div style={chatBoxStyle}>
        {messages.map((m) => (
          <p key={m.id} style={messageStyle}>
            {m.text}
          </p>
        ))}
      </div>
      <div style={inputBoxStyle}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your message..."
          style={inputStyle}
        />
        <button onClick={sendMessage} style={buttonStyle}>
          Send
        </button>
      </div>
    </div>
  );
};

const containerStyle = {
  padding: "10px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  backgroundColor: "#fefefe",
  height: "100%",
  display: "flex",
  flexDirection: "column",
};

const chatBoxStyle = {
  flex: 1,
  overflowY: "auto",
  border: "1px solid #ddd",
  padding: "10px",
  marginBottom: "10px",
  height: "300px",
};

const messageStyle = {
  margin: "5px 0",
  padding: "8px",
  backgroundColor: "#e0f7fa",
  borderRadius: "6px",
};

const inputBoxStyle = {
  display: "flex",
  gap: "10px",
};

const inputStyle = {
  flex: 1,
  padding: "10px",
  fontSize: "16px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const buttonStyle = {
  padding: "10px 20px",
  fontSize: "16px",
  backgroundColor: "#4CAF50",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

export default Chat;
