import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function AddInternship() {
  const [title, setTitle] = useState("");
  const [skills, setSkills] = useState("");
  const navigate = useNavigate();

  const handleAdd = async () => {
    await addDoc(collection(db, "internships"), {
      title,
      skills: skills.split(",").map((s) => s.trim()),
    });

    alert("Internship Added!");
    navigate("/admin/manage");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-blue-200">

      <Navbar />

      <div className="p-8 max-w-xl mx-auto">

        <button
          onClick={() => navigate("/admin")}
          className="text-blue-600 mb-4"
        >
          ← Back
        </button>

        <h1 className="text-2xl font-bold mb-4">
          ➕ Add Internship
        </h1>

        <input
          placeholder="Internship Title"
          className="w-full p-3 border rounded mb-3"
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Skills (comma separated)"
          className="w-full p-3 border rounded mb-3"
          onChange={(e) => setSkills(e.target.value)}
        />

        <button
          onClick={handleAdd}
          className="bg-green-500 text-white px-4 py-2 rounded w-full"
        >
          Add Internship
        </button>

      </div>
    </div>
  );
}