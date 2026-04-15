import React, { useEffect, useMemo, useState } from "react";
import { FaPause, FaPlay, FaRotateLeft } from "react-icons/fa6";
import "../styles/study.css";

const MODES = {
  Focus: 25 * 60,
  "Short Break": 5 * 60,
};

function formatSeconds(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = Math.floor(totalSeconds % 60)
    .toString()
    .padStart(2, "0");
  return `${mins}:${secs}`;
}

export function FocusTimer({ className = "" }) {
  const [mode, setMode] = useState("Focus");
  const [secondsLeft, setSecondsLeft] = useState(MODES.Focus);
  const [running, setRunning] = useState(false);

  const totalForMode = useMemo(() => MODES[mode], [mode]);
  const progressPercent = useMemo(
    () => ((totalForMode - secondsLeft) / totalForMode) * 100,
    [secondsLeft, totalForMode]
  );

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setSecondsLeft(MODES[nextMode]);
    setRunning(false);
  };

  const reset = () => {
    setSecondsLeft(MODES[mode]);
    setRunning(false);
  };

  return (
    <div className={`panel ${className}`.trim()}>
      <div className="panel__header">
        <div className="panel__title">Focus Timer</div>
        <div className="panel__subtitle">Use Pomodoro sessions while studying.</div>
      </div>

      <div className="study-panel">
        <div className="mode-tabs">
          {Object.keys(MODES).map((item) => (
            <button
              key={item}
              className={`mode-tab ${item === mode ? "mode-tab--active" : ""}`}
              onClick={() => switchMode(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="timer-value">{formatSeconds(secondsLeft)}</div>
        <div className="progress">
          <div className="progress__bar" style={{ width: `${progressPercent}%` }} />
        </div>

        <div className="timer-actions">
          <button className="btn btn--primary" onClick={() => setRunning((prev) => !prev)}>
            {running ? <FaPause /> : <FaPlay />} {running ? "Pause" : "Start"}
          </button>
          <button className="btn btn--ghost" onClick={reset}>
            <FaRotateLeft /> Reset
          </button>
        </div>
      </div>
    </div>
  );
}

