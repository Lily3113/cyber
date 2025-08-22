// Import the functions you need from the SDKs
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD5jfGbij08gy2LWw7L9NZe9NNikPajW8c",
  authDomain: "cyber-9d62f.firebaseapp.com",
  projectId: "cyber-9d62f",
  storageBucket: "cyber-9d62f.firebasestorage.app",
  messagingSenderId: "176595231169",
  appId: "1:176595231169:web:46cc8814f41013e4758f40",
  measurementId: "G-Y27T44S5FH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export auth and firestore instances
export const auth = getAuth(app);
export const db = getFirestore(app);
