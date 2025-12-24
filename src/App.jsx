import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Stats from "./pages/Stats";
import { TaskProvider } from "./store/taskContext";

function App() {
  return (
    <TaskProvider>
      <Router>
        <nav style={{ padding: "10px", display: "flex", gap: "10px" }}>
          <Link to="/">Home</Link>
          <Link to="/stats">Stats</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/stats" element={<Stats />} />
        </Routes>
      </Router>
    </TaskProvider>
  );
}

export default App;
