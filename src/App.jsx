import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { auth, db } from "./firebase-config";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import logo from "./logo.png";
import AuthPage from "./AuthPage";
import AdminDashboard from "./AdminDashboard"; 
import HomePage from "./HomePage";   // ✅ new pages
import LearnPage from "./LearnPage";
import ChallengesPage from "./ChallengesPage";
import QuizPage from "./QuizPage";
import ProfilePage from "./ProfilePage";
import "./App.css";

export default function App() {
  const [stage, setStage] = useState("splash"); 
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null);

  // Auth listener
  useEffect(() => {
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        setCurrentUser(user);
        const userDoc = doc(db, "users", user.uid);
        const docSnap = await getDoc(userDoc);
        if (docSnap.exists()) setUserRole(docSnap.data().role);
        setStage("welcome");
      } else {
        setCurrentUser(null);
        setUserRole(null);
      }
    });
  }, []);

  // Splash → Loading → Auth
  useEffect(() => {
    let timer;
    if (stage === "splash") timer = setTimeout(() => setStage("loading"), 3000);
    else if (stage === "loading") timer = setTimeout(() => setStage("auth"), 2000);
    return () => clearTimeout(timer);
  }, [stage]);

  return (
    <div className="app-container">
      {/* Splash Screen */}
      {stage === "splash" && (
        <motion.div
          className="splash-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          <motion.img
            src={logo}
            alt="CyberShield Logo"
            className="logo"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
          />
        </motion.div>
      )}

      {/* Loading Screen */}
      {stage === "loading" && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="loader">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
        </motion.div>
      )}

      {/* Auth Page */}
      {stage === "auth" && <AuthPage setStage={setStage} />}

      {/* Welcome or Dashboard */}
      {stage === "welcome" && (
        <Router>
          <Routes>
            {/* Admin Routes */}
            {userRole === "admin" ? (
              <Route path="/*" element={<AdminDashboard currentUser={currentUser} signOut={signOut} />} />
            ) : (
              <>
                {/* Normal User Routes */}
                <Route path="/" element={<Navigate to="/home" />} />
                <Route path="/home" element={<HomePage user={currentUser} />} />
                <Route path="/learn" element={<LearnPage />} />
                <Route path="/challenges" element={<ChallengesPage />} />
                <Route path="/quiz" element={<QuizPage />} />
                <Route path="/profile" element={<ProfilePage user={currentUser} signOut={signOut} />} />
              </>
            )}
          </Routes>
        </Router>
      )}
    </div>
  );
}
