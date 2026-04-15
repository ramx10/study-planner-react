import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FaPlus } from "react-icons/fa6";
import "../styles/tasks.css";

const CATEGORIES = ["Study", "Coding", "Gym", "Personal"];
const PRIORITIES = ["Low", "Medium", "High"];

export function TaskComposer({ onAdd }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Study");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  const canSubmit = useMemo(() => title.trim().length > 0, [title]);

  const submit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    onAdd({ title, category, priority, dueDate: dueDate || null });
    setTitle("");
    setCategory("Study");
    setPriority("Medium");
    setDueDate("");
  };

  return (
    <form className="composer" onSubmit={submit}>
      <div className="composer__row">
        <label className="field">
          <div className="field__label">Task</div>
          <input
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Review React hooks, solve 2 DSA problems…"
            maxLength={120}
          />
        </label>

        <label className="field field--sm">
          <div className="field__label">Category</div>
          <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="field field--sm">
          <div className="field__label">Priority</div>
          <select className="input" value={priority} onChange={(e) => setPriority(e.target.value)}>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>

        <label className="field field--sm">
          <div className="field__label">Due date</div>
          <input className="input" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        </label>

        <motion.button
          type="submit"
          className="btn btn--primary"
          disabled={!canSubmit}
          whileTap={{ scale: 0.98 }}
        >
          <FaPlus /> Add
        </motion.button>
      </div>
    </form>
  );
}

