import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./components/Landing";
import AuthGateway from "./components/AuthGateway"; // ✅ new
import Dashboard from "./components/Dashboard";
import VideoRoom from "./components/VideoRoom";
import Whiteboard from "./components/Whiteboard";
import Chat from "./components/Chat";
import CollaborationRoom from "./components/CollaborationRoom";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<AuthGateway />} /> {/* ✅ new */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/video" element={<VideoRoom />} />
        <Route path="/whiteboard" element={<Whiteboard />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/room" element={<CollaborationRoom />} />
      </Routes>
    </Router>
  );
}

export default App;
