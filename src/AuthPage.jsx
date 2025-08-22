import React, { useState } from "react";
import { motion } from "framer-motion";
import { auth, db } from "./firebase-config";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { doc, setDoc, getDocs, collection } from "firebase/firestore";
import logo from "./logo.png";
import "./App.css";

export default function AuthPage({ setStage }) {
  const [mode, setMode] = useState("login"); // login | signup
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Password strength check
  const getPasswordStrength = () => {
    if (password.length === 0) return "";
    if (password.length < 6) return "Weak";
    if (/[A-Z]/.test(password) && /\d/.test(password) && password.length >= 8)
      return "Strong";
    return "Medium";
  };

  // Sign Up
  const signUp = async () => {
    setError("");
    setMessage("");
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const usersSnapshot = await getDocs(collection(db, "users"));
      const role = usersSnapshot.empty ? "admin" : "user";

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        email,
        role,
        createdAt: new Date(),
      });

      setMessage(`Account created! Role: ${role}`);
      setMode("login");
    } catch (error) {
      setError(error.message);
    }
  };

  // Login
  const login = async () => {
    setError("");
    setMessage("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setStage("welcome");
    } catch (error) {
      setError(error.message);
    }
  };

  // Forgot Password
  const resetPassword = async () => {
    if (!email) {
      setError("Enter your email first");
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      setMessage("Password reset email sent!");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <motion.div
      className="auth-screen"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      {/* Logo */}
      <motion.img
        src={logo}
        alt="CyberShield Logo"
        className="auth-logo"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
      />

      <h2>{mode === "login" ? "Login" : "Sign Up"}</h2>

      <motion.input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        whileFocus={{ scale: 1.02, borderColor: "#1ABC9C" }}
      />

      <div className="password-container">
        <motion.input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          whileFocus={{ scale: 1.02, borderColor: "#1ABC9C" }}
        />
        <span
          className="toggle-password"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? "🙈" : "👁️"}
        </span>
      </div>

      {/* Password strength only in sign up */}
      {mode === "signup" && password && (
        <p className="password-strength">Strength: {getPasswordStrength()}</p>
      )}

      {/* Confirm Password */}
      {mode === "signup" && (
        <motion.input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          whileFocus={{ scale: 1.02, borderColor: "#1ABC9C" }}
        />
      )}

      {/* Error + Success messages */}
      {error && <p className="error-message">{error}</p>}
      {message && <p className="success-message">{message}</p>}

      {/* Actions */}
      {mode === "login" ? (
        <>
          <motion.button whileHover={{ scale: 1.1 }} onClick={login}>
            Login
          </motion.button>
          <p className="link" onClick={() => setMode("signup")}>
            New here? Create account
          </p>
          <p className="link" onClick={resetPassword}>
            Forgot password?
          </p>
        </>
      ) : (
        <>
          <motion.button whileHover={{ scale: 1.1 }} onClick={signUp}>
            Sign Up
          </motion.button>
          <p className="link" onClick={() => setMode("login")}>
            Already have an account? Login
          </p>
        </>
      )}
    </motion.div>
  );
}
