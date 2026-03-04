import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RealAnalysis from "./pages/RealAnalysis";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/real-analysis" element={<RealAnalysis />} />
    </Routes>
  );
}

export default App;