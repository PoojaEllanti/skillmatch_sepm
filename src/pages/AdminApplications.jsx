import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  getDocs,
  updateDoc,
  doc,
} from "firebase/firestore";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function AdminApplications() {
  const [apps, setApps] = useState([]);
  const navigate = useNavigate();

  const fetchData = async () => {
    const snap = await getDocs(collection(db, "applications"));

    setApps(
      snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
    );
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🔥 UPDATE STATUS (NO RELOAD)
  const updateStatus = async (id, status) => {
    await updateDoc(doc(db, "applications", id), {
      status,
    });

    // 🔥 UPDATE UI INSTANTLY
    setApps((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, status } : app
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-200">
      <Navbar />

      <div className="p-8 max-w-6xl mx-auto">

        <button
          onClick={() => navigate("/admin")}
          className="text-blue-600 mb-4"
        >
          ← Back
        </button>

        <h1 className="text-3xl font-bold mb-6">
          📊 Applications
        </h1>

        {apps.length === 0 && <p>No applications yet</p>}

        {apps.map((app) => (
          <div
            key={app.id}
            className="bg-white p-6 rounded-xl shadow mb-4"
          >

            <h3 className="font-bold text-lg">
              {app.jobTitle}
            </h3>

            <p className="text-gray-600">
              {app.userEmail}
            </p>

            {/* 🔥 STATUS DISPLAY */}
            <p className="mt-2 font-semibold">
              {app.status === "pending" && (
                <span className="text-yellow-600">🟡 Pending</span>
              )}
              {app.status === "accepted" && (
                <span className="text-green-600">🟢 Accepted</span>
              )}
              {app.status === "rejected" && (
                <span className="text-red-600">🔴 Rejected</span>
              )}
            </p>

            {/* 🔥 BUTTONS */}
            <div className="mt-3">
              <button
                onClick={() => updateStatus(app.id, "accepted")}
                className="bg-green-500 text-white px-3 py-1 rounded mr-2"
              >
                Accept
              </button>

              <button
                onClick={() => updateStatus(app.id, "rejected")}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Reject
              </button>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}