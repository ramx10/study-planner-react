import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaCheck, FaRegCircle, FaTrash } from "react-icons/fa6";
import { getDueMeta, priorityMeta } from "../utils/taskUtils";
import "../styles/tasks.css";

export function TaskList({ tasks, onToggleCompleted, onDelete }) {
  return (
    <div className="task-list" aria-live="polite">
      {tasks.length === 0 ? (
        <div className="empty">
          <div className="empty__title">No tasks found</div>
          <div className="empty__subtitle">Try clearing filters or adding a new task.</div>
        </div>
      ) : (
        <AnimatePresence initial={false}>
          {tasks.map((t) => {
            const due = getDueMeta(t);
            const pr = priorityMeta(t.priority);

            return (
              <motion.div
                key={t.id}
                layout
                className={[
                  "task-card",
                  t.completed ? "task-card--done" : "",
                  due.isOverdue ? "task-card--overdue" : "",
                ].join(" ")}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <button
                  className={["check", t.completed ? "check--on" : ""].join(" ")}
                  onClick={() => onToggleCompleted(t.id)}
                  aria-label={t.completed ? "Mark as pending" : "Mark as completed"}
                  title={t.completed ? "Completed" : "Mark complete"}
                >
                  {t.completed ? <FaCheck /> : <FaRegCircle />}
                </button>

                <div className="task-card__body">
                  <div className="task-card__top">
                    <div className="task-title" title={t.title}>
                      {t.title}
                    </div>
                    <div className="task-actions">
                      <button className="icon-btn" onClick={() => onDelete(t.id)} aria-label="Delete task">
                        <FaTrash />
                      </button>
                    </div>
                  </div>

                  <div className="task-card__meta">
                    <span className={["badge", "badge--category", `badge--cat-${t.category.toLowerCase()}`].join(" ")}>
                      {t.category}
                    </span>
                    <span className={["badge", `badge--prio-${pr.tone}`].join(" ")}>{t.priority}</span>
                    {t.dueDate ? (
                      <span className={["badge", due.isOverdue ? "badge--overdue" : "badge--due"].join(" ")}>
                        Due {due.label}
                      </span>
                    ) : (
                      <span className="badge badge--muted">No due date</span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      )}
    </div>
  );
}

