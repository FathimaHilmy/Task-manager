import { BrowserRouter, Routes, Route } from "react-router-dom";
import Log from "./logpage.jsx";
import Tasks from "./tasks.jsx";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Log />} />
        <Route path="/tasks" element={<Tasks />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
