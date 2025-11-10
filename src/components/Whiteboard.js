import React, { useRef, useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

const Whiteboard = () => {
  const canvasRef = useRef(null);
  const [color, setColor] = useState("#000000");
  const [lineWidth, setLineWidth] = useState(2);
  const [isErasing, setIsErasing] = useState(false);
  const [history, setHistory] = useState([]);
  const [redoStack, setRedoStack] = useState([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.lineCap = "round";

    const draw = (x, y, color, width, erase) => {
      ctx.strokeStyle = erase ? "#ffffff" : color;
      ctx.lineWidth = width;
      ctx.lineTo(x, y);
      ctx.stroke();
    };

    const handleMouseMove = (e) => {
      if (e.buttons !== 1) return;
      const x = e.offsetX;
      const y = e.offsetY;
      draw(x, y, color, lineWidth, isErasing);
      socket.emit("draw", { x, y, color, lineWidth, isErasing });
    };

    const handleMouseDown = () => {
      ctx.beginPath();
      setRedoStack([]);
      setHistory((prev) => [
        ...prev,
        ctx.getImageData(0, 0, canvas.width, canvas.height),
      ]);
    };

    canvas.addEventListener("mousedown", handleMouseDown);
    canvas.addEventListener("mousemove", handleMouseMove);

    socket.on("draw", ({ x, y, color, lineWidth, isErasing }) => {
      draw(x, y, color, lineWidth, isErasing);
    });

    return () => {
      canvas.removeEventListener("mousedown", handleMouseDown);
      canvas.removeEventListener("mousemove", handleMouseMove);
    };
  }, [color, lineWidth, isErasing]);

  const undo = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (history.length > 0) {
      const last = history[history.length - 1];
      setRedoStack((r) => [
        ...r,
        ctx.getImageData(0, 0, canvas.width, canvas.height),
      ]);
      ctx.putImageData(last, 0, 0);
      setHistory((h) => h.slice(0, -1));
    }
  };

  const redo = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (redoStack.length > 0) {
      const last = redoStack[redoStack.length - 1];
      ctx.putImageData(last, 0, 0);
      setRedoStack((r) => r.slice(0, -1));
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    socket.emit("clear");
  };

  useEffect(() => {
    socket.on("clear", () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    });
  }, []);

  return (
    <div>
      <h2>Collaborative Whiteboard</h2>
      <div>
        <label>Color: </label>
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
        <label>Thickness: </label>
        <input
          type="range"
          min="1"
          max="10"
          value={lineWidth}
          onChange={(e) => setLineWidth(e.target.value)}
        />
        <button onClick={() => setIsErasing(!isErasing)}>
          {isErasing ? "Pen" : "Eraser"}
        </button>
        <button onClick={undo}>Undo</button>
        <button onClick={redo}>Redo</button>
        <button onClick={clearCanvas}>Clear</button>
      </div>
      <canvas
        ref={canvasRef}
        width={800}
        height={500}
        style={{ border: "1px solid black" }}
      />
    </div>
  );
};

export default Whiteboard;
