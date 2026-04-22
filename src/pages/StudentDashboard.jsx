import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useEffect } from "react";
import { db, auth } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useSkills } from "../context/SkillContext";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { setSkills } = useSkills();

  // 🔥 LOAD SKILLS FROM FIREBASE
  useEffect(() => {
    const loadSkills = async () => {
      const snap = await getDoc(doc(db, "users", auth.currentUser.uid));

      if (snap.exists()) {
        setSkills(snap.data().skills || []);
      }
    };

    loadSkills();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <Navbar />

      <div className="p-8 max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold mb-8">
          👋 Welcome to SkillMatch Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-6">

          {/* SKILLS */}
          <div
            onClick={() => navigate("/student/skills")}
            className="cursor-pointer bg-gradient-to-r from-blue-500 to-blue-700 text-white p-8 rounded-2xl shadow-lg hover:scale-105 transition"
          >
            🎯 Skill Profile
          </div>

          {/* INTERNSHIPS */}
          <div
            onClick={() => navigate("/student/internships")}
            className="cursor-pointer bg-gradient-to-r from-green-500 to-green-700 text-white p-8 rounded-2xl shadow-lg hover:scale-105 transition"
          >
            💼 Internships
          </div>

          {/* MATCH */}
          <div
            onClick={() => navigate("/student/match")}
            className="cursor-pointer bg-gradient-to-r from-purple-500 to-purple-700 text-white p-8 rounded-2xl shadow-lg hover:scale-105 transition"
          >
            📊 Match Score
          </div>

          {/* PROFILE */}
          <div
            onClick={() => navigate("/student/profile")}
            className="cursor-pointer bg-gradient-to-r from-pink-500 to-pink-700 text-white p-8 rounded-2xl shadow-lg hover:scale-105 transition"
          >
            👤 Profile
          </div>

          {/* APPLICATIONS */}
          <div
            onClick={() => navigate("/student/applications")}
            className="cursor-pointer bg-gradient-to-r from-yellow-500 to-yellow-600 text-white p-8 rounded-2xl shadow-lg hover:scale-105 transition"
          >
            📄 Applications
          </div>

        </div>

      </div>
    </div>
  );
}