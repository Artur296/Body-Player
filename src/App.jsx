import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Demo from "./pages/Demo";
import Game from "./pages/Game";
import Statistics from "./pages/Statistics";

export default function App() {
  return (
    <BrowserRouter basename="/Body-Player">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/game" element={<Game />} />
        <Route path="/statistics" element={<Statistics />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
