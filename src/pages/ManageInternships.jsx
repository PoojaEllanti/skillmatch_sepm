import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function ManageInternships() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const fetchData = async () => {
    const snap = await getDocs(collection(db, "internships"));
    setData(
      snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
    );
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "internships", id));
    alert("Deleted!");
    fetchData();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-gray-200">

      <Navbar />

      <div className="p-8 max-w-6xl mx-auto">

        {/* 🔙 BACK */}
        <button
          onClick={() => navigate("/admin")}
          className="text-blue-600 mb-4 hover:underline"
        >
          ← Back
        </button>

        <h1 className="text-3xl font-bold mb-6">
          📋 Manage Internships
        </h1>

        <div className="grid md:grid-cols-2 gap-6">

          {data.length === 0 && (
            <p className="text-gray-500">
              No internships available.
            </p>
          )}

          {data.map((item) => {
            // 🔥 SAFE SKILLS HANDLING
            const skillsArray = Array.isArray(item.skills)
              ? item.skills
              : item.skills?.split(",") || [];

            return (
              <div
                key={item.id}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition"
              >
                {/* TITLE */}
                <h3 className="font-bold text-lg text-gray-800">
                  {item.title || "No Title"}
                </h3>

                {/* SKILLS */}
                <p className="text-sm text-gray-500 mt-2">
                  Required Skills:
                </p>

                <div className="mt-2 flex flex-wrap gap-2">
                  {skillsArray.map((s, i) => (
                    <span
                      key={i}
                      className="bg-gray-200 px-2 py-1 rounded text-sm"
                    >
                      {s.trim()}
                    </span>
                  ))}
                </div>

                {/* DELETE BUTTON */}
                <button
                  onClick={() => handleDelete(item.id)}
                  className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                >
                  Delete
                </button>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}