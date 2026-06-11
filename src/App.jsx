import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import BuilderPage from "./builder/BuilderPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/build" element={<BuilderPage />} />
    </Routes>
  );
}
