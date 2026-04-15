import React from "react";
import { FaGraduationCap } from "react-icons/fa";
import { motion } from "framer-motion";
import "../styles/navbar.css";

export function Navbar() {
  return (
    <header className="nav">
      <motion.div
        className="nav__brand"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="nav__icon" aria-hidden="true">
          <FaGraduationCap />
        </div>
        <div className="nav__title">Study Planner Dashboard</div>
      </motion.div>
      <div className="nav__right">
        <div className="nav__pill" title="Frontend-only demo">
          GitOps Demo UI
        </div>
      </div>
    </header>
  );
}

