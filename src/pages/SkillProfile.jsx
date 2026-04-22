import { useState } from "react";
import Navbar from "../components/Navbar";
import { useSkills } from "../context/SkillContext";
import { db, auth } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function SkillProfile() {
  const { skills, setSkills } = useSkills();
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const suggested = [
    "HTML", "CSS", "JavaScript", "React", "Node.js",
    "Python", "Java", "C++", "MongoDB", "SQL", "Firebase", "AWS"
  ];

  // 🔥 SAVE TO FIREBASE
  const saveSkills = async (updatedSkills) => {
    await setDoc(
      doc(db, "users", auth.currentUser.uid),
      { skills: updatedSkills },
      { merge: true }
    );
  };

  // ➕ ADD SKILL
  const addSkill = (skill) => {
    if (!skill.trim()) return;

    if (!skills.includes(skill)) {
      const updated = [...skills, skill];
      setSkills(updated);
      saveSkills(updated);
    }

    setInput("");
  };

  // ❌ REMOVE SKILL
  const removeSkill = (skill) => {
    const updated = skills.filter((s) => s !== skill);
    setSkills(updated);
    saveSkills(updated);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-200">
      <Navbar />

      <div className="p-8 max-w-xl mx-auto">

        {/* BACK */}
        <button
          onClick={() => navigate("/student")}
          className="text-blue-600 mb-4"
        >
          ← Back to Dashboard
        </button>

        <div className="bg-white p-6 rounded-2xl shadow-lg">

          <h1 className="text-2xl font-bold mb-4">
            🧠 Skill Profile
          </h1>

          {/* INPUT */}
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addSkill(input)}
            placeholder="Press Enter to add skill"
            className="w-full p-3 border rounded mb-4"
          />

          {/* CURRENT SKILLS */}
          <div className="flex flex-wrap gap-2 mb-4">
            {skills.map((skill, i) => (
              <span
                key={i}
                onClick={() => removeSkill(skill)}
                className="bg-blue-200 px-3 py-1 rounded cursor-pointer hover:bg-red-200"
              >
                {skill} ❌
              </span>
            ))}
          </div>

          {/* SUGGESTED */}
          <h2 className="font-semibold mb-2">
            🌍 Suggested Skills
          </h2>

          <div className="flex flex-wrap gap-2">
            {suggested.map((s, i) => (
              <button
                key={i}
                onClick={() => addSkill(s)}
                className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
              >
                + {s}
              </button>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}