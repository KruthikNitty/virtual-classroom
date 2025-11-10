// whiteboard.js
const socket = io("http://localhost:5000");
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

canvas.addEventListener("mousemove", (e) => {
  if (e.buttons !== 1) return;
  const x = e.offsetX;
  const y = e.offsetY;
  ctx.lineTo(x, y);
  ctx.stroke();
  socket.emit("draw", { x, y });
});

socket.on("draw", ({ x, y }) => {
  ctx.lineTo(x, y);
  ctx.stroke();
});
