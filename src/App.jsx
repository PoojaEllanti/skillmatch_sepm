import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

// Student Pages
import StudentDashboard from "./pages/StudentDashboard";
import SkillProfile from "./pages/SkillProfile";
import Internships from "./pages/Internships";
import MatchResult from "./pages/MatchResult";
import Applications from "./pages/Applications";
import Profile from "./pages/Profile";

// Admin Pages
import AdminDashboard from "./pages/AdminDashboard";
import AddInternship from "./pages/AddInternship";
import ManageInternships from "./pages/ManageInternships";
import AdminApplications from "./pages/AdminApplications";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🔐 AUTH ROUTES */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🎓 STUDENT FLOW */}
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/student/skills" element={<SkillProfile />} />
        <Route path="/student/internships" element={<Internships />} />
        <Route path="/student/match" element={<MatchResult />} />
        <Route path="/student/applications" element={<Applications />} />
        <Route path="/student/profile" element={<Profile />} />

        {/* 🧑‍💼 ADMIN FLOW */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/add" element={<AddInternship />} />
        <Route path="/admin/manage" element={<ManageInternships />} />
        <Route path="/admin/applications" element={<AdminApplications />} />

        {/* 🚫 INVALID ROUTE → REDIRECT */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;