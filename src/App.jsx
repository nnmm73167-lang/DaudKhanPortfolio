import Home from "./PAGE/Home";
import AdminLogin from "./PAGE/AdminLogin";
import { Routes, Route } from "react-router-dom";
import AdminDashboard from "./PAGE/AdminDashboard";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/adminDashboard" element={<AdminDashboard />} />
    
    </Routes>
  );
}

export default App;
