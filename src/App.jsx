import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Donor from "./pages/Donor";
import Recipient from "./pages/Recipient";
import Analyst from "./pages/Analyst";
import "./App.css";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/donor" element={<Donor />} />
        <Route path="/recipient" element={<Recipient />} />
        <Route path="/analyst" element={<Analyst />} />
      </Routes>
    </Router>
  );
}

export default App;