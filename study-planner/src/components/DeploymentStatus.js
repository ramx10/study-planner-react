import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FaCircleCheck, FaCircleExclamation, FaClockRotateLeft, FaPlay } from "react-icons/fa6";
import "../styles/deploy.css";

function formatTime(dt) {
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(dt);
}

function randomPastDate() {
  const mins = 5 + Math.floor(Math.random() * 360);
  return new Date(Date.now() - mins * 60 * 1000);
}

export function DeploymentStatus() {
  const [lastCommitTime, setLastCommitTime] = useState(() => randomPastDate());
  const [buildStatus, setBuildStatus] = useState("Success"); // Success | Failed
  const [deploymentStatus, setDeploymentStatus] = useState("Running");

  const [phase, setPhase] = useState("idle"); // idle | deploying | done
  const [message, setMessage] = useState("");

  const buildMeta = useMemo(() => {
    if (buildStatus === "Success") return { tone: "good", icon: <FaCircleCheck /> };
    return { tone: "bad", icon: <FaCircleExclamation /> };
  }, [buildStatus]);

  const simulateDeploy = async () => {
    if (phase === "deploying") return;
    setPhase("deploying");
    setMessage("Deploying… syncing manifests with ArgoCD");
    setDeploymentStatus("Running");

    await new Promise((r) => setTimeout(r, 1200));
    const nextBuild = Math.random() < 0.85 ? "Success" : "Failed";
    setBuildStatus(nextBuild);
    setLastCommitTime(new Date());

    await new Promise((r) => setTimeout(r, 900));
    if (nextBuild === "Success") {
      setMessage("Deployment successful. App is running.");
      setPhase("done");
    } else {
      setMessage("Build failed. Fix pipeline issues and re-deploy.");
      setPhase("done");
    }
  };

  return (
    <div className="panel">
      <div className="panel__header">
        <div className="panel__title">Deployment Status</div>
        <div className="panel__subtitle">GitOps simulation for Project 2.</div>
      </div>

      <div className="deploy">
        <div className="deploy__row">
          <div className="deploy__k">
            <FaClockRotateLeft aria-hidden="true" /> Last commit time
          </div>
          <div className="deploy__v">{formatTime(lastCommitTime)}</div>
        </div>
        <div className="deploy__row">
          <div className="deploy__k">Build status</div>
          <div className={["deploy__v", `tone--${buildMeta.tone}`].join(" ")}>
            <span className="deploy__icon" aria-hidden="true">
              {buildMeta.icon}
            </span>
            {buildStatus}
          </div>
        </div>
        <div className="deploy__row">
          <div className="deploy__k">Deployment</div>
          <div className="deploy__v tone--info">{deploymentStatus}</div>
        </div>

        <div className="deploy__actions">
          <motion.button
            className="btn btn--primary"
            onClick={simulateDeploy}
            disabled={phase === "deploying"}
            whileTap={{ scale: 0.98 }}
          >
            <FaPlay /> {phase === "deploying" ? "Simulating…" : "Simulate Deploy"}
          </motion.button>
        </div>

        {message ? (
          <motion.div
            className={["deploy__msg", buildStatus === "Success" ? "deploy__msg--good" : "deploy__msg--bad"].join(" ")}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {message}
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}

