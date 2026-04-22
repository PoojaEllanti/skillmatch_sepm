import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="bg-white shadow-md px-6 py-4 flex justify-between items-center">

      <h1
        onClick={() => navigate("/student")}
        className="text-xl font-bold text-blue-600 cursor-pointer"
      >
        SkillMatch 🚀
      </h1>

      <button
        onClick={() => navigate("/")}
        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
      >
        Logout
      </button>

    </div>
  );
}