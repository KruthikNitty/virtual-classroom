import React from "react";
import VideoRoom from "./VideoRoom";
import Whiteboard from "./Whiteboard";
import Chat from "./Chat";

const CollaborationRoom = () => {
  return (
    <div style={containerStyle}>
      <h1 style={{ textAlign: "center" }}>Live Classroom</h1>

 
      <div style={videoWrapperStyle}>
        <VideoRoom />
      </div>

      <div style={toolsWrapperStyle}>
        <div style={toolBoxStyle}>
          <Whiteboard />
        </div>
        <div style={toolBoxStyle}>
          <Chat />
        </div>
      </div>
    </div>
  );
};


const containerStyle = {
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};


const videoWrapperStyle = {
  width: "100%",
  maxWidth: "1200px",
  margin: "0 auto",
};


const toolsWrapperStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "20px",
  padding: "0 10px",
};


const toolBoxStyle = {
  minWidth: "300px",
  backgroundColor: "#f9f9f9",
  padding: "10px",
  borderRadius: "8px",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)",
};

export default CollaborationRoom;