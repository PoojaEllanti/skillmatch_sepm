import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import { calculateMatch } from "../utils/match";
import Navbar from "../components/Navbar";
import { useSkills } from "../context/SkillContext";

export default function MatchResult() {
  const { skills } = useSkills();
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const snap = await getDocs(collection(db, "internships"));
      setData(snap.docs.map(d => d.data()));
    };
    fetch();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-200">
      <Navbar />

      <div className="p-8">
        <h1 className="text-xl font-bold mb-4">📊 Matching Results</h1>

        {data.map((item, i) => {
          const res = calculateMatch(skills, item.skills);

          return (
            <div key={i} className="bg-white p-4 rounded-xl shadow mb-3">
              <h3>{item.title}</h3>
              <p>{res.score}% Match</p>
              <p className="text-red-500">
                Missing: {res.missing.join(", ")}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}