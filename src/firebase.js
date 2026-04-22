import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth"; // 🔥 IMPORTANT

const firebaseConfig = {
  apiKey: "AIzaSyA9zr29X1nWhf23psVXP8zEnwHM1Tevi0g",
  authDomain: "skillmatch-a84f4.firebaseapp.com",
  projectId: "skillmatch-a84f4",
  storageBucket: "skillmatch-a84f4.firebasestorage.app",
  messagingSenderId: "67618660528",
  appId: "1:67618660528:web:c789d494eb85b110e3db75"
};

const app = initializeApp(firebaseConfig);

// 🔥 EXPORT BOTH
export const db = getFirestore(app);
export const auth = getAuth(app);