// src/lib/firebase.js
// Replace these with your actual Firebase project credentials from console.firebase.google.com
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyATUr40tbsJxmenBPbYNMSDapfBp_yN3e8",
  authDomain: "minimart-f42da.firebaseapp.com",
  projectId: "minimart-f42da",
  storageBucket: "minimart-f42da.firebasestorage.app",
  messagingSenderId: "365279869227",
  appId: "1:365279869227:web:b9dd8cfdcde55b4f4f2d6e",
  measurementId: "G-LCPZG5THY3",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;
