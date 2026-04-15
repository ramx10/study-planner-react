function normalize(s) {
  return String(s || "").trim().toLowerCase();
}

export function getStats(tasks) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  return { total, completed, pending };
}

export function filterTasks(tasks, { query, category, status }) {
  const q = normalize(query);
  return tasks.filter((t) => {
    const matchesQuery = q.length === 0 || normalize(t.title).includes(q);
    const matchesCategory = category === "All" || t.category === category;
    const matchesStatus =
      status === "All" || (status === "Completed" ? t.completed : !t.completed);
    return matchesQuery && matchesCategory && matchesStatus;
  });
}

export function priorityMeta(priority) {
  if (priority === "High") return { tone: "high" };
  if (priority === "Low") return { tone: "low" };
  return { tone: "med" };
}

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export function getDueMeta(task) {
  if (!task.dueDate) return { isOverdue: false, label: "" };
  const today = startOfToday();
  const due = new Date(task.dueDate + "T00:00:00");
  const diffDays = Math.round((due - today) / (1000 * 60 * 60 * 24));
  const isOverdue = !task.completed && diffDays < 0;

  let label = task.dueDate;
  if (diffDays === 0) label = "today";
  else if (diffDays === 1) label = "tomorrow";
  else if (diffDays === -1) label = "yesterday";
  else if (diffDays > 1) label = `in ${diffDays} days`;
  else if (diffDays < -1) label = `${Math.abs(diffDays)} days ago`;

  return { isOverdue, label };
}

