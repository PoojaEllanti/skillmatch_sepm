import { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Applications() {
  const [apps, setApps] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      const q = query(
        collection(db, "applications"),
        where("userId", "==", auth.currentUser.uid)
      );

      const snap = await getDocs(q);

      setApps(
        snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    };

    fetch();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200">
      <Navbar />

      <div className="p-8 max-w-5xl mx-auto">

        <button onClick={() => navigate("/student")} className="text-blue-600 mb-4">
          ← Back
        </button>

        <h1 className="text-3xl font-bold mb-6">
          📄 Applied Internships
        </h1>

        {apps.length === 0 ? (
          <p>No applications yet.</p>
        ) : (
          apps.map((job) => (
            <div key={job.id} className="bg-white p-4 rounded shadow mb-3">

              <h3>{job.jobTitle}</h3>

              <p className="mt-2 font-semibold">
                {job.status === "pending" && (
                  <span className="text-yellow-600">🟡 Pending</span>
                )}
                {job.status === "accepted" && (
                  <span className="text-green-600">🟢 Accepted</span>
                )}
                {job.status === "rejected" && (
                  <span className="text-red-600">🔴 Rejected</span>
                )}
              </p>

            </div>
          ))
        )}

      </div>
    </div>
  );
}