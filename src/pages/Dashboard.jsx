import { useState, useEffect } from "react";
import SkillForm from "../components/SkillForm";
import { calculateMatch } from "../utils/match";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import { seedInternships } from "../utils/seedData";

export default function Dashboard() {
  const [skills, setSkills] = useState([]);
  const [internships, setInternships] = useState([]);

  useEffect(() => {
    const fetchInternships = async () => {
      const snapshot = await getDocs(collection(db, "internships"));
      const data = snapshot.docs.map(doc => doc.data());
      setInternships(data);
    };

    fetchInternships();
  }, []);

  // 🔥 Sorting logic
  const sortedInternships = internships
    .map(internship => ({
      ...internship,
      match: calculateMatch(skills, internship.skills),
    }))
    .sort((a, b) => b.match.score - a.match.score);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      {/* 🚀 TEMP BUTTON (REMOVE AFTER USE) */}
      <button
        onClick={seedInternships}
        className="bg-purple-500 text-white px-4 py-2 rounded mb-4"
      >
        Upload Internship Data 🚀
      </button>

      <SkillForm setSkills={setSkills} />

      <h2 className="text-2xl font-bold mt-6">
        Recommended Internships
      </h2>

      <div className="grid md:grid-cols-2 gap-4 mt-4">
        {sortedInternships.map((internship, index) => {
          const result = internship.match;

          return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 p-6">

    <h1 className="text-4xl font-bold text-center mb-6 text-gray-800">
      🚀 SkillMatch Dashboard
    </h1>

    {/* Skill Input */}
    <div className="max-w-xl mx-auto">
      <SkillForm setSkills={setSkills} />
    </div>

    <h2 className="text-2xl font-semibold mt-8 mb-4 text-center">
      🎯 Recommended Internships
    </h2>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {sortedInternships.map((internship, index) => {
        const result = internship.match;

        return (
          <div
            key={index}
            className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <h3 className="text-xl font-bold text-gray-800">
              {internship.title}
            </h3>

            {/* Match Score */}
            <div className="mt-3">
              <p className="text-sm text-gray-600">
                Match Score
              </p>

              <div className="w-full bg-gray-200 h-3 rounded-full mt-1">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full"
                  style={{ width: `${result.score}%` }}
                />
              </div>

              <p className="text-right text-sm font-semibold mt-1">
                {result.score}%
              </p>
            </div>

            {/* Skills */}
            <div className="mt-4">
              <p className="text-green-600 font-semibold text-sm">
                ✔ Matched Skills
              </p>
              <div className="flex flex-wrap gap-2 mt-1">
                {result.matched.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-3">
              <p className="text-red-500 font-semibold text-sm">
                ✖ Missing Skills
              </p>
              <div className="flex flex-wrap gap-2 mt-1">
                {result.missing.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);
        })}
      </div>
    </div>
  );
}