import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

import { SkillProvider } from "./context/SkillContext"; // ✅ IMPORTANT

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <SkillProvider>   {/* 🔥 WRAP APP */}
      <App />
    </SkillProvider>
  </React.StrictMode>
);

