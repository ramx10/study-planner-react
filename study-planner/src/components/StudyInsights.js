import React, { useMemo } from "react";
import { FaClock, FaListCheck, FaTriangleExclamation } from "react-icons/fa6";
import "../styles/study.css";

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

function isDueToday(task) {
  if (!task.dueDate) return false;
  const due = new Date(`${task.dueDate}T00:00:00`);
  return due.getTime() === startOfToday().getTime();
}

function isOverdue(task) {
  if (!task.dueDate || task.completed) return false;
  const due = new Date(`${task.dueDate}T00:00:00`);
  return due < startOfToday();
}

export function StudyInsights({ tasks }) {
  const metrics = useMemo(() => {
    const todayDue = tasks.filter(isDueToday).length;
    const overdue = tasks.filter(isOverdue).length;
    const highPending = tasks.filter((t) => t.priority === "High" && !t.completed).length;

    const byCategory = ["Study", "Coding", "Gym", "Personal"].map((cat) => {
      const total = tasks.filter((t) => t.category === cat).length;
      const done = tasks.filter((t) => t.category === cat && t.completed).length;
      const progress = total > 0 ? Math.round((done / total) * 100) : 0;
      return { cat, total, done, progress };
    });

    return { todayDue, overdue, highPending, byCategory };
  }, [tasks]);

  return (
    <div className="panel">
      <div className="panel__header">
        <div className="panel__title">Study Insights</div>
        <div className="panel__subtitle">Your day-at-a-glance academic progress.</div>
      </div>

      <div className="study-panel">
        <div className="insight-grid">
          <div className="insight-item">
            <div className="insight-item__k">
              <FaClock /> Due today
            </div>
            <div className="insight-item__v">{metrics.todayDue}</div>
          </div>
          <div className="insight-item">
            <div className="insight-item__k">
              <FaTriangleExclamation /> Overdue
            </div>
            <div className="insight-item__v tone--bad">{metrics.overdue}</div>
          </div>
          <div className="insight-item">
            <div className="insight-item__k">
              <FaListCheck /> High priority pending
            </div>
            <div className="insight-item__v tone--warn">{metrics.highPending}</div>
          </div>
        </div>

        <div className="category-progress">
          <div className="category-progress__title">Category completion</div>
          {metrics.byCategory.map((item) => (
            <div className="category-row" key={item.cat}>
              <div className="category-row__meta">
                <span>{item.cat}</span>
                <span>
                  {item.done}/{item.total || 0}
                </span>
              </div>
              <div className="progress">
                <div className="progress__bar" style={{ width: `${item.progress}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

