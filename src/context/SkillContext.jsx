import { createContext, useContext, useState } from "react";

const SkillContext = createContext();

export function SkillProvider({ children }) {
  // 🧠 User Skills
  const [skills, setSkills] = useState([]);

  // 📄 Applied Jobs
  const [applications, setApplications] = useState([]);

  return (
    <SkillContext.Provider
      value={{
        skills,
        setSkills,
        applications,
        setApplications,
      }}
    >
      {children}
    </SkillContext.Provider>
  );
}

// 🔥 Custom Hook
export function useSkills() {
  const context = useContext(SkillContext);

  if (!context) {
    throw new Error("useSkills must be used inside SkillProvider");
  }

  return context;
}