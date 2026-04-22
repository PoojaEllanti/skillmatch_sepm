import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

export async function seedInternships() {
  const internships = [
    {
      title: "Frontend Developer Intern",
      skills: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      title: "Backend Developer Intern",
      skills: ["Node.js", "Express", "MongoDB"],
    },
    {
      title: "Full Stack Developer Intern",
      skills: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
    },
    {
      title: "Data Analyst Intern",
      skills: ["Python", "Pandas", "SQL", "Excel"],
    },
    {
      title: "AI/ML Intern",
      skills: ["Python", "Machine Learning", "TensorFlow"],
    },
  ];

  try {
    for (let internship of internships) {
      await addDoc(collection(db, "internships"), internship);
    }
    console.log("🔥 Data added successfully!");
    alert("Internships uploaded!");
  } catch (error) {
    console.error(error);
  }
}