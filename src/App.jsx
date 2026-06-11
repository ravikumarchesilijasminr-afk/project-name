import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Quiz from "./pages/Quiz";
import Progress from "./pages/Progress";
import Admin from "./pages/Admin";
import "./styles/Login.css";
import PythonCourse from "./pages/PythonCourse";
import DBMSCourse from "./pages/DBMSCourse";
import DSACourse from "./pages/DSACourse";
import JavaCourse from "./pages/JavaCourse";
import ReactCourse from "./pages/ReactCourse";
import WebCourse from "./pages/WebCourse";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/py-course" element={<PythonCourse />} />
        <Route path="/dbms-course" element={<DBMSCourse />} />
        <Route path="/dsa-course" element={<DSACourse />} />
        <Route path="/java-course" element={<JavaCourse />} />
        <Route path="/react-course" element={<ReactCourse />} />
        <Route path="/web-course" element={<WebCourse />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;