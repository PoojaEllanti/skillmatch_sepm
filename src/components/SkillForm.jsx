import { useState } from "react";

export default function SkillForm({ setSkills }) {
  const [input, setInput] = useState("");

  const handleSave = () => {
    const skills = input.split(",").map(s => s.trim());
    setSkills(skills);
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-md">
      <h2 className="text-lg font-semibold mb-2">Enter Your Skills</h2>

      <input
        type="text"
        placeholder="HTML, CSS, JavaScript"
        className="border p-2 w-full rounded"
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        onClick={handleSave}
        className="bg-green-500 text-white px-4 py-2 mt-2 rounded"
      >
        Save Skills
      </button>
    </div>
  );
}