const express = require("express");
const http = require("http");
const socketIO = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("User connected");
  socket.on("draw", (data) => {
    socket.broadcast.emit("draw", data);
  });
});

server.listen(5000, () => {
  console.log("Socket.IO server running on port 5000");
});
