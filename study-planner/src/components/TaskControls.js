import React from "react";
import { FaFilter, FaMagnifyingGlass, FaTrash } from "react-icons/fa6";
import "../styles/tasks.css";

const CATEGORIES = ["All", "Study", "Coding", "Gym", "Personal"];
const STATUSES = ["All", "Pending", "Completed"];

export function TaskControls({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  status,
  onStatusChange,
  onClearCompleted,
  completedCount,
}) {
  return (
    <div className="controls">
      <div className="controls__left">
        <div className="control">
          <FaMagnifyingGlass className="control__icon" aria-hidden="true" />
          <input
            className="input input--search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search tasks…"
            aria-label="Search tasks"
          />
        </div>
      </div>

      <div className="controls__right">
        <div className="control control--select" title="Filter">
          <FaFilter className="control__icon" aria-hidden="true" />
          <select className="input" value={category} onChange={(e) => onCategoryChange(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select className="input" value={status} onChange={(e) => onStatusChange(e.target.value)}>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <button className="btn btn--ghost" onClick={onClearCompleted} disabled={completedCount === 0}>
          <FaTrash /> Clear completed
        </button>
      </div>
    </div>
  );
}

