import React from 'react';
import './App.css';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Mock icons for demonstration
const UserIcon = () => (
  <svg className="nav-icon" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
  </svg>
);

const DykIcon = () => (
  <svg className="card-icon" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
  </svg>
);

const TipsIcon = () => (
  <svg className="card-icon" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 110-6 3 3 0 010 6z" />
  </svg>
);

export default function HomePage({ user }) {
  // Use optional chaining to safely access user properties, with a fallback.
  const userName = user?.displayName || user?.email || 'Guest';
  const progress = 60; // Dynamic value for progress

  return (
    <div className="homepage">
      {/* Navbar */}
      <nav className="navbar">
        <ul className="nav-links">
          <li><Link to="/home">Home</Link></li>
          <li><Link to="/learn">Learn</Link></li>
          <li><Link to="/challenges">Challenges</Link></li>
          <li><Link to="/quiz">Quiz</Link></li>
        </ul>
        <UserIcon />
      </nav>

      {/* Header and Progress */}
      <motion.header
        className="header container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Use the new 'userName' variable here */}
        <h1 className="user-greeting text-center">Welcome {userName}!</h1>
        <div className="progress-container">
          <div className="progress-bar">
            <motion.div
              className="progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            ></motion.div>
          </div>
          <p className="progress-text text-center">
            Level 3 — {progress}% to next level
          </p>
        </div>
      </motion.header>

      {/* Info Cards */}
      <main className="container">
        <div className="content-grid">
          <motion.div
            className="info-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="card-header card-header-dyk">
              <DykIcon />
              <span>DYK</span>
            </div>
            <p className="card-text">
              Cyber attacks can be carried out for various reasons, including financial gain and espionage.
            </p>
          </motion.div>

          <motion.div
            className="info-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="card-header">
              <TipsIcon />
              <span>Tips</span>
            </div>
            <p className="card-text">
              Use strong passwords that include a mix of letters, numbers, and symbols.
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  );
}