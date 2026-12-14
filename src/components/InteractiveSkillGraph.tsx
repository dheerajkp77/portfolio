"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Cpu, Layers } from "lucide-react";
import { playPop, playTick } from "@/lib/sound";

interface TechNode {
  id: string;
  name: string;
  layer: "Frontend" | "State" | "Real-Time" | "Backend & Infra";
  color: string;
  pattern: string;
  linkedProjects: { id: string; label: string; metric: string }[];
}

const TECH_NODES: TechNode[] = [
  {
    id: "react",
    name: "React.js (18 / 19)",
    layer: "Frontend",
    color: "#38bdf8",
    pattern:
      "Modular design systems, memoized high-FPS canvas/drag tools, lazy boundaries, and custom hooks across 20+ production apps.",
    linkedProjects: [
      { id: "lumaflo-platform", label: "Lumaflo.io", metric: "1,930 commits" },
      { id: "prep-food-labeling", label: "PrepGuardin", metric: "462 commits" },
      { id: "stitch-design-suite", label: "Stitch CAD", metric: "108 commits" },
    ],
  },
  {
    id: "nextjs",
    name: "Next.js (SSR / SSG)",
    layer: "Frontend",
    color: "#818cf8",
    pattern:
      "App Router, Server Components, SSR/SSG caching, SEO metadata, and bundle code-splitting — reducing load times by 50%.",
    linkedProjects: [
      { id: "circle-match", label: "Circle Match", metric: "566 commits" },
      { id: "custom-gantt-library", label: "Custom Gantt", metric: "0 deps" },
      { id: "examprep-ng", label: "ExamPrep NG", metric: "Next.js 16" },
    ],
  },
  {
    id: "typescript",
    name: "TypeScript & Zod / Yup",
    layer: "Frontend",
    color: "#22d3ee",
    pattern:
      "End-to-end strict type contracts, runtime schema validation (Zod & Yup), and complex multi-step Formik / React Hook Form wizards.",
    linkedProjects: [
      { id: "stitch-design-suite", label: "Stitch CAD", metric: "Zod + RHF" },
      { id: "pcs-tally", label: "PCS Tally", metric: "GAAP Forms" },
      { id: "jobflex", label: "JobFlex", metric: "Formik + Yup" },
    ],
  },
  {
    id: "redux",
    name: "Redux Toolkit",
    layer: "State",
    color: "#a855f7",
    pattern:
      "Normalized state slices, O(1) timeline lookups, encrypted Redux Persist, and complex multi-module state orchestration.",
    linkedProjects: [
      { id: "lumaflo-platform", label: "Lumaflo.io", metric: "1,360+ PRs" },
      { id: "custom-gantt-library", label: "Custom Gantt", metric: "Live Grid" },
      { id: "prep-food-labeling", label: "PrepGuardin", metric: "Label Editor" },
    ],
  },
  {
    id: "tanstack",
    name: "TanStack Query & Zustand",
    layer: "State",
    color: "#f59e0b",
    pattern:
      "Optimistic message/vote mutations, background cache invalidation, infinite pagination, and lightweight UI stores.",
    linkedProjects: [
      { id: "circle-match", label: "Circle Match", metric: "Vote Router" },
      { id: "calendar-scheduler", label: "CalendarScheduler", metric: "149 commits" },
      { id: "pcs-tally", label: "PCS Tally", metric: "Finance Sync" },
    ],
  },
  {
    id: "realtime",
    name: "Socket.IO · Agora · FCM",
    layer: "Real-Time",
    color: "#f43f5e",
    pattern:
      "Bi-directional WebSocket rooms, UNSURE-vote thread spawning, Agora RTC video, Firebase push notifications, and webhook alerts.",
    linkedProjects: [
      { id: "circle-match", label: "Circle Match", metric: "Socket + Agora" },
      { id: "jobflex", label: "JobFlex", metric: "Live Dispatch" },
      { id: "safeguard-360", label: "SafeGuard 360", metric: "SOS Webhooks" },
    ],
  },
  {
    id: "backend",
    name: "Node.js · Express · DBs",
    layer: "Backend & Infra",
    color: "#34d399",
    pattern:
      "Express 5 REST APIs, OTP auth, PostgreSQL/Supabase, MongoDB/Mongoose, MySQL, and automated 90-day retention jobs.",
    linkedProjects: [
      { id: "pcs-tally", label: "PCS Tally", metric: "Express + Mongo" },
      { id: "examprep-ng", label: "ExamPrep & CEIP", metric: "Supabase + Mongo" },
      { id: "jobflex", label: "JobFlex API", metric: "31 API commits" },
    ],
  },
  {
    id: "devops",
    name: "Docker · Maps · AI Coding",
    layer: "Backend & Infra",
    color: "#38bdf8",
    pattern:
      "Multi-container Docker Compose setups, MapLibre/Leaflet/Google Maps geospatial UIs, FullCalendar, and AI-assisted code review.",
    linkedProjects: [
      { id: "safeguard-360", label: "SafeGuard 360", metric: "MapLibre GL" },
      { id: "calendar-scheduler", label: "CalendarScheduler", metric: "FullCalendar" },
      { id: "pcs-tally", label: "PCS Tally", metric: "Docker Compose" },
    ],
  },
];

export function InteractiveSkillGraph() {
  const [selected, setSelected] = useState<TechNode>(TECH_NODES[0]);

  const openProjectModal = (id: string) => {
    playPop();
    window.dispatchEvent(new CustomEvent("open-project-modal", { detail: id }));
  };

  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <div
            className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 font-mono text-[11px] uppercase tracking-widest"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--bg-subtle)",
              color: "var(--accent)",
            }}
          >
            <Cpu className="h-3.5 w-3.5" />
            Interactive Stack-to-Product Circuit
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Every Skill Mapped to{" "}
            <span className="text-spatial-gradient">Real Shipped Code.</span>
          </h2>
          <p
            className="mx-auto mt-3 max-w-2xl text-sm sm:text-base"
            style={{ color: "var(--fg-muted)" }}
          >
            Select any technology node below to inspect how I architect with it
            and jump directly into the production systems it powers.
          </p>
        </div>

        <div className="spatial-window mt-10 grid overflow-hidden rounded-3xl lg:grid-cols-12">
          {/* Left 7 Cols: Interactive Skill Nodes */}
          <div
            className="grid gap-3 border-b p-5 sm:grid-cols-2 sm:p-7 lg:col-span-7 lg:border-r lg:border-b-0"
            style={{ borderColor: "var(--border)" }}
          >
            {TECH_NODES.map((node) => {
              const active = selected.id === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => {
                    playTick(680);
                    setSelected(node);
                  }}
                  onClick={() => {
                    playPop();
                    setSelected(node);
                  }}
                  className="flex flex-col justify-between rounded-2xl border p-4 text-left transition-all hover:cursor-pointer"
                  style={{
                    borderColor: active ? node.color : "var(--border)",
                    backgroundColor: active
                      ? "var(--bg-subtle-hover)"
                      : "var(--bg-subtle)",
                    boxShadow: active
                      ? `0 0 28px -8px ${node.color}66`
                      : undefined,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono text-[10px] uppercase tracking-wider"
                      style={{ color: node.color }}
                    >
                      {node.layer}
                    </span>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        backgroundColor: node.color,
                        opacity: active ? 1 : 0.45,
                      }}
                    />
                  </div>
                  <div className="mt-2 font-display text-base font-bold">
                    {node.name}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 5 Cols: Connected Production Circuit Readout */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
            >
              <div
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold"
                style={{
                  backgroundColor: `${selected.color}22`,
                  color: selected.color,
                }}
              >
                <Layers className="h-3.5 w-3.5" />
                {selected.layer} Architecture
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold">
                {selected.name}
              </h3>

              <p
                className="mt-3 text-sm leading-relaxed"
                style={{ color: "var(--fg-muted)" }}
              >
                {selected.pattern}
              </p>

              <div className="mt-6">
                <div
                  className="font-mono text-[11px] uppercase tracking-wider"
                  style={{ color: "var(--fg-soft)" }}
                >
                  Connected Production Systems (Click to Open)
                </div>

                <div className="mt-3 space-y-2.5">
                  {selected.linkedProjects.map((proj) => (
                    <button
                      key={proj.id + proj.label}
                      type="button"
                      onClick={() => openProjectModal(proj.id)}
                      className="flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition-colors hover:border-sky-400/50 hover:cursor-pointer"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--bg-subtle)",
                      }}
                    >
                      <div>
                        <div className="text-sm font-semibold">
                          {proj.label}
                        </div>
                        <div
                          className="font-mono text-[11px]"
                          style={{ color: selected.color }}
                        >
                          {proj.metric}
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4"
                        style={{ color: "var(--fg-muted)" }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
