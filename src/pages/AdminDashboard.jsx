import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-200">

      <Navbar />

      <div className="p-8 max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold mb-8">
          🧑‍💼 Admin Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-6">

          {/* ADD */}
          <div
            onClick={() => navigate("/admin/add")}
            className="cursor-pointer bg-green-500 text-white p-8 rounded-2xl shadow-lg hover:scale-105"
          >
            ➕ Add Internship
          </div>

          {/* MANAGE */}
          <div
            onClick={() => navigate("/admin/manage")}
            className="cursor-pointer bg-blue-500 text-white p-8 rounded-2xl shadow-lg hover:scale-105"
          >
            📋 Manage Internships
          </div>

          {/* APPLICATIONS */}
          <div
            onClick={() => navigate("/admin/applications")}
            className="cursor-pointer bg-purple-500 text-white p-8 rounded-2xl shadow-lg hover:scale-105"
          >
            📊 View Applications
          </div>

        </div>

      </div>
    </div>
  );
}