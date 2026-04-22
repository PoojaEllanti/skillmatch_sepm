import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { db, auth } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    course: "",
    branch: "",
    year: "",
    bio: "",
    skills: [],
  });

  const [editMode, setEditMode] = useState(true); // 🔥 KEY
  const navigate = useNavigate();

  // 🔥 LOAD DATA
  useEffect(() => {
    const fetch = async () => {
      const snap = await getDoc(doc(db, "users", auth.currentUser.uid));

      if (snap.exists()) {
        const userData = snap.data();

        setData({
          ...data,
          ...userData,
        });

        // 👉 IF DATA EXISTS → SHOW VIEW MODE
        if (userData.name) {
          setEditMode(false);
        }
      }
    };

    fetch();
  }, []);

  // 💾 SAVE
  const handleSave = async () => {
    await setDoc(
      doc(db, "users", auth.currentUser.uid),
      data,
      { merge: true }
    );

    alert("Profile saved!");
    setEditMode(false); // 🔥 SWITCH TO VIEW MODE
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <Navbar />

      <div className="p-8 max-w-3xl mx-auto">

        <button
          onClick={() => navigate("/student")}
          className="text-blue-600 mb-4"
        >
          ← Back
        </button>

        <h1 className="text-3xl font-bold mb-6">
          👤 Profile Details
        </h1>

        {/* ================= EDIT MODE ================= */}
        {editMode ? (
          <>
            {/* SUMMARY */}
            <div className="bg-white p-6 rounded-2xl shadow mb-6">
              <h2 className="font-semibold mb-2">Summary</h2>

              <textarea
                value={data.bio}
                onChange={(e) =>
                  setData({ ...data, bio: e.target.value })
                }
                className="w-full border p-3 rounded"
              />
            </div>

            {/* FORM */}
            <div className="bg-white p-6 rounded-2xl shadow grid md:grid-cols-2 gap-4">

              <input
                placeholder="Full Name"
                value={data.name}
                onChange={(e) =>
                  setData({ ...data, name: e.target.value })
                }
                className="border p-2 rounded"
              />

              <input
                placeholder="Email"
                value={data.email}
                onChange={(e) =>
                  setData({ ...data, email: e.target.value })
                }
                className="border p-2 rounded"
              />

              <input
                placeholder="Phone"
                value={data.phone}
                onChange={(e) =>
                  setData({ ...data, phone: e.target.value })
                }
                className="border p-2 rounded"
              />

              <input
                placeholder="College"
                value={data.college}
                onChange={(e) =>
                  setData({ ...data, college: e.target.value })
                }
                className="border p-2 rounded"
              />

              <input
                placeholder="Course"
                value={data.course}
                onChange={(e) =>
                  setData({ ...data, course: e.target.value })
                }
                className="border p-2 rounded"
              />

              <input
                placeholder="Branch"
                value={data.branch}
                onChange={(e) =>
                  setData({ ...data, branch: e.target.value })
                }
                className="border p-2 rounded"
              />

              <input
                placeholder="Passout Year"
                value={data.year}
                onChange={(e) =>
                  setData({ ...data, year: e.target.value })
                }
                className="border p-2 rounded"
              />

            </div>

            <button
              onClick={handleSave}
              className="mt-6 bg-blue-600 text-white px-6 py-2 rounded"
            >
              Save Changes
            </button>
          </>
        ) : (
          /* ================= VIEW MODE ================= */
          <div className="bg-white p-6 rounded-2xl shadow space-y-4">

            <div className="flex justify-between">
              <h2 className="text-xl font-semibold">Profile</h2>

              <button
                onClick={() => setEditMode(true)}
                className="text-blue-600"
              >
                Edit
              </button>
            </div>

            <p><b>Name:</b> {data.name}</p>
            <p><b>Email:</b> {data.email}</p>
            <p><b>Phone:</b> {data.phone}</p>
            <p><b>College:</b> {data.college}</p>
            <p><b>Course:</b> {data.course}</p>
            <p><b>Branch:</b> {data.branch}</p>
            <p><b>Year:</b> {data.year}</p>

            <div>
              <b>Summary:</b>
              <p className="text-gray-600">{data.bio}</p>
            </div>

            {/* 🔥 SKILLS DISPLAY */}
            <div>
              <b>Skills:</b>
              <div className="flex flex-wrap gap-2 mt-2">
                {(data.skills || []).map((s, i) => (
                  <span
                    key={i}
                    className="bg-blue-200 px-3 py-1 rounded"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}