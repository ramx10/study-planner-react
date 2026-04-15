import React from "react";
import { motion } from "framer-motion";
import { FaListCheck, FaCircleCheck, FaClock } from "react-icons/fa6";
import "../styles/stats.css";

export function StatsCards({ stats }) {
  const items = [
    { key: "total", label: "Total tasks", value: stats.total, icon: <FaListCheck /> },
    { key: "completed", label: "Completed", value: stats.completed, icon: <FaCircleCheck /> },
    { key: "pending", label: "Pending", value: stats.pending, icon: <FaClock /> },
  ];

  return (
    <div className="stats">
      {items.map((it, idx) => (
        <motion.div
          key={it.key}
          className="stat-card"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: idx * 0.04 }}
        >
          <div className="stat-card__icon" aria-hidden="true">
            {it.icon}
          </div>
          <div className="stat-card__meta">
            <div className="stat-card__label">{it.label}</div>
            <div className="stat-card__value">{it.value}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

