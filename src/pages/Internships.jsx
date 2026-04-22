import { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import {
  collection,
  getDocs,
  addDoc,
  serverTimestamp,
  query,
  where,
} from "firebase/firestore";
import { calculateMatch } from "../utils/match";
import Navbar from "../components/Navbar";
import { useSkills } from "../context/SkillContext";
import { useNavigate } from "react-router-dom";

export default function Internships() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  const { skills } = useSkills();
  const navigate = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      const snap = await getDocs(collection(db, "internships"));
      setData(
        snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    };
    fetch();
  }, []);

  const handleApply = async (job) => {
    const q = query(
      collection(db, "applications"),
      where("jobId", "==", job.id),
      where("userId", "==", auth.currentUser.uid)
    );

    const snap = await getDocs(q);

    if (!snap.empty) {
      alert("Already applied!");
      return;
    }

    await addDoc(collection(db, "applications"), {
      jobId: job.id,
      jobTitle: job.title,
      userId: auth.currentUser.uid,
      userEmail: auth.currentUser.email,
      status: "pending", // 🔥 IMPORTANT
      appliedAt: serverTimestamp(),
    });

    alert("Applied successfully!");
  };

  const filtered = data.filter((item) =>
    item?.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-blue-200">
      <Navbar />

      <div className="p-8 max-w-6xl mx-auto">

        <button onClick={() => navigate("/student")} className="text-blue-600 mb-4">
          ← Back
        </button>

        <h1 className="text-3xl font-bold mb-6">
          💼 Internship Opportunities
        </h1>

        <input
          placeholder="Search..."
          className="w-full p-3 mb-6 border rounded"
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="grid md:grid-cols-3 gap-6">
          {filtered.map((item) => {
            const skillsArray = Array.isArray(item.skills)
              ? item.skills
              : item.skills?.split(",") || [];

            const res = calculateMatch(skills, skillsArray);

            return (
              <div key={item.id} className="bg-white p-6 rounded-xl shadow">

                <h3 className="font-bold">{item.title}</h3>
                <p>{res.score}% Match</p>

                <button
                  onClick={() => handleApply(item)}
                  className="mt-3 bg-blue-500 text-white px-4 py-2 rounded"
                >
                  Apply
                </button>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}