import React, { useMemo, useState } from "react";
import "./styles/app.css";
import { Navbar } from "./components/Navbar";
import { StatsCards } from "./components/StatsCards";
import { TaskComposer } from "./components/TaskComposer";
import { TaskControls } from "./components/TaskControls";
import { TaskList } from "./components/TaskList";
import { DeploymentStatus } from "./components/DeploymentStatus";
import { useLocalStorageState } from "./hooks/useLocalStorageState";
import { filterTasks, getStats } from "./utils/taskUtils";

const STORAGE_KEY = "study_planner_tasks_v1";

function App() {
  const [tasks, setTasks] = useLocalStorageState(STORAGE_KEY, []);

  const [query, setQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All"); // All | Pending | Completed

  const visibleTasks = useMemo(
    () => filterTasks(tasks, { query, category: filterCategory, status: filterStatus }),
    [tasks, query, filterCategory, filterStatus]
  );

  const stats = useMemo(() => getStats(tasks), [tasks]);

  const addTask = (draft) => {
    const now = new Date();
    const next = {
      id: crypto.randomUUID(),
      title: draft.title.trim(),
      category: draft.category,
      priority: draft.priority,
      dueDate: draft.dueDate || null, // yyyy-mm-dd
      completed: false,
      createdAt: now.toISOString(),
      completedAt: null,
    };
    setTasks((prev) => [next, ...prev]);
  };

  const toggleCompleted = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id !== id
          ? t
          : {
              ...t,
              completed: !t.completed,
              completedAt: !t.completed ? new Date().toISOString() : null,
            }
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((t) => !t.completed));
  };

  return (
    <div className="app-shell">
      <Navbar />

      <main className="app-main">
        <section className="grid">
          <div className="col-span-12">
            <StatsCards stats={stats} />
          </div>

          <div className="col-span-12 col-span-lg-8 stack">
            <div className="panel">
              <div className="panel__header">
                <div className="panel__title">Tasks</div>
                <div className="panel__subtitle">Add, organize, and track your study plan.</div>
              </div>

              <TaskComposer onAdd={addTask} />
              <TaskControls
                query={query}
                onQueryChange={setQuery}
                category={filterCategory}
                onCategoryChange={setFilterCategory}
                status={filterStatus}
                onStatusChange={setFilterStatus}
                onClearCompleted={clearCompleted}
                completedCount={stats.completed}
              />

              <TaskList tasks={visibleTasks} onToggleCompleted={toggleCompleted} onDelete={deleteTask} />
            </div>
          </div>

          <div className="col-span-12 col-span-lg-4 stack">
            <DeploymentStatus />
            <div className="panel panel--hint">
              <div className="panel__header">
                <div className="panel__title">DevOps Integration (Concept)</div>
                <div className="panel__subtitle">
                  Jenkins builds → Docker packages → Nginx serves → ArgoCD deploys (GitOps).
                </div>
              </div>
              <ul className="hint-list">
                <li>
                  Keep the UI state in <span className="mono">localStorage</span> for a lightweight frontend-only demo.
                </li>
                <li>
                  CI can run <span className="mono">npm test</span> + <span className="mono">npm run build</span>.
                </li>
                <li>
                  ArgoCD sync would pull the container tag/manifest changes from Git.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;