"use client";

import { useState } from "react";

interface Stage {
  readonly id: string;
  readonly label: string;
  readonly role: string;
  readonly detail: string;
}

const STUDYVERSE_STAGES: readonly Stage[] = [
  {
    id: "nginx",
    label: "Nginx Edge",
    role: "TLS & Protocol Router",
    detail:
      "Terminates HTTPS, serves cached static/media assets, forwards standard Django requests to uWSGI, and upgrades `/ws/` connections to Daphne.",
  },
  {
    id: "uwsgi-daphne",
    label: "uWSGI + Daphne",
    role: "Sync HTTP + ASGI WebSockets",
    detail:
      "Separates blocking CRUD/checkout views from persistent course chat rooms, WebSocket notifications, and SSE Gemini streaming.",
  },
  {
    id: "redis-celery",
    label: "Redis + Celery / Beat",
    role: "Broker, Channel Layer & Cron",
    detail:
      "Drives Channels pub/sub across worker rooms, scheduled 7:00 AM study reminders, and asynchronous VAPID Web Push dispatch.",
  },
  {
    id: "postgres-piston",
    label: "PostgreSQL + Piston + Gemini",
    role: "Persistence, Sandboxed Execution & AI",
    detail:
      "Stores 10 modular Django apps in PostgreSQL 17, runs untrusted learner code inside isolated Piston containers, and streams contextual Gemini explanations.",
  },
];

export function ArchitectureExplorer() {
  const [activeId, setActiveId] = useState<string>(STUDYVERSE_STAGES[0].id);
  const activeStage =
    STUDYVERSE_STAGES.find((stage) => stage.id === activeId) ??
    STUDYVERSE_STAGES[0];

  return (
    <div className="my-6 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] p-4 font-sans">
      <div className="mb-3 flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span>Interactive Topology Explorer · Click a layer</span>
        <span>8-Container Stack</span>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {STUDYVERSE_STAGES.map((stage) => {
          const isActive = stage.id === activeStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveId(stage.id)}
              aria-pressed={isActive}
              className={`cursor-pointer rounded border px-3 py-2 text-left text-xs transition-colors ${
                isActive
                  ? "border-[var(--text)] bg-[var(--bg)] text-[var(--text)]"
                  : "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-hover)]"
              }`}
            >
              <div className="font-medium">{stage.label}</div>
              <div className="mt-0.5 text-[11px] opacity-80">{stage.role}</div>
            </button>
          );
        })}
      </div>
      <div className="mt-3 border-t border-[var(--border)] pt-3 text-sm leading-relaxed text-[var(--text)]">
        <span className="font-medium">{activeStage.label}:</span>{" "}
        <span className="text-[var(--text-muted)]">{activeStage.detail}</span>
      </div>
    </div>
  );
}
