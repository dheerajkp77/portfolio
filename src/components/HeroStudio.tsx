"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowDown,
  Check,
  Copy,
  GitCommit,
  Network,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/portfolio";
import { playPop, playTick } from "@/lib/sound";

type StudioTab = "telemetry" | "terminal" | "blueprint";

const REPO_TELEMETRY = [
  { name: "Lumaflo.io Coaching Suite", commits: 1930, pct: 100, color: "#38bdf8" },
  { name: "Circle Match (Web + Admin + API)", commits: 566, pct: 68, color: "#818cf8" },
  { name: "PrepGuardin Food Labeling (4 Apps)", commits: 462, pct: 58, color: "#f59e0b" },
  { name: "CalendarScheduler Engine", commits: 149, pct: 38, color: "#34d399" },
  { name: "JobFlex Workforce Suite", commits: 122, pct: 33, color: "#f472b6" },
  { name: "Stitch Embroidery CAD + Precision", commits: 216, pct: 44, color: "#22d3ee" },
];

const BLUEPRINT_NODES = [
  {
    id: "ui",
    title: "Next.js 16 & React 19",
    role: "SSR / SSG & UI Layer",
    detail:
      "Server-rendered & statically generated views, code-splitting, lazy boundaries, and 60fps drag/canvas interactions — cutting load times by 50%.",
    color: "#38bdf8",
  },
  {
    id: "state",
    title: "TanStack · Redux · Zustand",
    role: "Client & Server State",
    detail:
      "Optimistic mutations, normalized O(1) slices, encrypted persistence, and deduplicated REST cache invalidation — boosting dev efficiency by 30%.",
    color: "#818cf8",
  },
  {
    id: "rt",
    title: "Socket.IO · Agora · FCM",
    role: "Real-Time Event Mesh",
    detail:
      "Sub-100ms bi-directional WebSockets for UNSURE-vote clarification threads, live shift dispatches, SOS geospatial alerts, and RTC video.",
    color: "#f59e0b",
  },
  {
    id: "api",
    title: "Node.js · Express · Docker",
    role: "API & Persistence",
    detail:
      "Express 5 REST APIs, PostgreSQL/Supabase, MongoDB/Mongoose, OTP auth, webhooks, and multi-container Docker Compose deployments.",
    color: "#34d399",
  },
];

const CLI_RESPONSES: Record<string, string[]> = {
  help: [
    "Available commands: whoami, projects, stack, impact, contact, clear",
  ],
  whoami: [
    "Dheeraj — Frontend-Focused Full-Stack Engineer (Punjab, India)",
    "4+ years shipping scalable React.js, Next.js, TypeScript & Node.js systems.",
    "3,700+ verified production commits across 20+ shipped applications.",
  ],
  projects: [
    "01. Lumaflo.io Coaching Platform     [1,930 commits · React, Redux, MUI]",
    "02. Circle Match Real-Time Platform  [566 commits   · Next.js, Socket.IO, Agora]",
    "03. PrepGuardin Food Labeling        [462 commits   · React-DnD, Redux, Node.js]",
    "04. Custom Gantt Chart Library       [0 deps        · Next.js, Redux, Pointer Engine]",
    "05. CalendarScheduler & SafeGuard360 [240 commits   · FullCalendar, MapLibre, Supabase]",
  ],
  stack: [
    "Frontend : React 19, Next.js 16 (SSR/SSG), TypeScript, Tailwind CSS",
    "State    : Redux Toolkit, TanStack Query, Zustand, Formik/Yup, RHF/Zod",
    "Backend  : Node.js, Express 5, Socket.IO, PostgreSQL, Supabase, MongoDB, Docker",
  ],
  impact: [
    "⚡ -50% Application Load Time via lazy loading, code splitting & SSR",
    "📈 +40% User Engagement across core interactive workflows",
    "🧩 +30% Project Delivery Efficiency via modular UI & state architecture",
    "🏆 Rising Star Award (Gym Management) + Client Appreciation (Custom Gantt)",
  ],
  contact: [
    `Email    : ${PROFILE.email}`,
    `Phone    : ${PROFILE.phone}`,
    `Domain   : https://${PROFILE.domain}`,
    `GitHub   : ${PROFILE.github}`,
  ],
};

export function HeroStudio() {
  const [activeTab, setActiveTab] = useState<StudioTab>("telemetry");
  const [copied, setCopied] = useState(false);
  const [selectedNode, setSelectedNode] = useState(BLUEPRINT_NODES[0]);
  const [cliInput, setCliInput] = useState("");
  const [cliHistory, setCliHistory] = useState<
    { cmd: string; out: string[] }[]
  >([
    {
      cmd: "whoami",
      out: CLI_RESPONSES.whoami,
    },
    {
      cmd: "impact",
      out: CLI_RESPONSES.impact,
    },
  ]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    playPop();
    if (cmd === "clear") {
      setCliHistory([]);
      setCliInput("");
      return;
    }
    const key = cmd.split(" ")[0];
    const out = CLI_RESPONSES[key] ?? [
      `Command not found: "${cmd}". Type "help" or click a preset chip below.`,
    ];
    setCliHistory((prev) => [...prev, { cmd, out }]);
    setCliInput("");
  };

  const handleCopyEmail = async () => {
    playPop();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="stage" className="relative pt-10 pb-20 sm:pt-14 sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Cinematic Spatial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-4xl text-center"
        >
          <div
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest"
            style={{
              backgroundColor: "var(--bg-subtle)",
              borderColor: "var(--border-strong)",
              color: "var(--accent)",
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            4+ Years · 3,700+ Production Commits · 20+ Shipped Systems
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl lg:leading-[1.04]">
            Interfaces Engineered to{" "}
            <span className="text-spatial-gradient">Feel Alive.</span>
          </h1>

          <p
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: "var(--fg-muted)" }}
          >
            I&apos;m <strong style={{ color: "var(--fg)" }}>{PROFILE.name}</strong>{" "}
            — a frontend-focused{" "}
            <strong style={{ color: "var(--fg)" }}>
              React.js, Next.js &amp; Node.js
            </strong>{" "}
            developer turning complex real-time workflows, custom schedulers,
            and multi-tenant SaaS products into effortless experiences.
          </p>

          {/* Action Row */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              onClick={() => playPop()}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition-transform hover:-translate-y-0.5"
              style={{
                background:
                  "linear-gradient(115deg, #38bdf8 0%, #a5b4fc 60%, #34d399 100%)",
              }}
            >
              Play With Live App Previews
              <ArrowDown className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="spatial-card inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium hover:cursor-pointer"
            >
              {copied ? (
                <>
                  <Check
                    className="h-4 w-4"
                    style={{ color: "var(--emerald)" }}
                  />
                  <span style={{ color: "var(--emerald)" }}>
                    {PROFILE.email} Copied!
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" style={{ color: "var(--accent)" }} />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="spatial-card flex h-11 w-11 items-center justify-center rounded-full"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="spatial-card flex h-11 w-11 items-center justify-center rounded-full"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* FLOATING 3-TAB INTERACTIVE VISION-OS STUDIO WINDOW */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="spatial-window mt-12 overflow-hidden rounded-3xl"
        >
          {/* Window Chrome + Interactive Mode Switcher */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-6"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--bg-subtle)",
            }}
          >
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              <span
                className="ml-2 hidden font-mono text-xs sm:inline"
                style={{ color: "var(--fg-soft)" }}
              >
                dheeraj-studio — interactive-inspector
              </span>
            </div>

            <div
              className="flex items-center gap-1 rounded-full border p-1"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-elevated)",
              }}
              role="tablist"
              aria-label="Hero studio mode"
            >
              {(
                [
                  {
                    id: "telemetry",
                    label: "Live Telemetry",
                    icon: Activity,
                  },
                  {
                    id: "terminal",
                    label: "Interactive CLI",
                    icon: Terminal,
                  },
                  {
                    id: "blueprint",
                    label: "System Blueprint",
                    icon: Network,
                  },
                ] as const
              ).map((t) => {
                const Icon = t.icon;
                const active = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onMouseEnter={() => playTick(650)}
                    onClick={() => {
                      playPop();
                      setActiveTab(t.id);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all hover:cursor-pointer"
                    style={{
                      backgroundColor: active
                        ? "var(--accent)"
                        : "transparent",
                      color: active ? "#020617" : "var(--fg-muted)",
                    }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* TAB 1: LIVE TELEMETRY & BENCHMARKS */}
          {activeTab === "telemetry" && (
            <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-12">
              {/* Left 7 Cols: Verified Repository Commit Distribution */}
              <div className="lg:col-span-7">
                <div className="flex items-center justify-between">
                  <span
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    <GitCommit
                      className="h-3.5 w-3.5"
                      style={{ color: "var(--accent)" }}
                    />
                    Verified Production Commit Velocity
                  </span>
                  <span
                    className="font-mono text-xs font-semibold"
                    style={{ color: "var(--emerald)" }}
                  >
                    3,700+ Total Commits
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {REPO_TELEMETRY.map((repo) => (
                    <div key={repo.name}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium">{repo.name}</span>
                        <span
                          className="font-mono"
                          style={{ color: "var(--fg-muted)" }}
                        >
                          {repo.commits.toLocaleString()} commits
                        </span>
                      </div>
                      <div
                        className="mt-1.5 h-2 w-full overflow-hidden rounded-full"
                        style={{ backgroundColor: "var(--bg-subtle)" }}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${repo.pct}%` }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: repo.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 5 Cols: Performance & Delivery Benchmarks */}
              <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                <div
                  className="rounded-2xl border p-4"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <Zap className="h-3.5 w-3.5 text-amber-400" />
                      Load-Time Optimization Benchmark
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 font-mono text-[10px] font-bold"
                      style={{
                        backgroundColor: "rgba(52, 211, 153, 0.16)",
                        color: "var(--emerald)",
                      }}
                    >
                      -50% FASTER
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5 font-mono text-[11px]">
                    <div>
                      <div
                        className="flex justify-between"
                        style={{ color: "var(--fg-soft)" }}
                      >
                        <span>Before (Unoptimized Bundle)</span>
                        <span>3.4s FCP</span>
                      </div>
                      <div className="mt-1 h-2 w-full rounded-full bg-rose-500/35" />
                    </div>
                    <div>
                      <div className="flex justify-between">
                        <span style={{ color: "var(--emerald)" }}>
                          After (SSR + Code Split + Lazy)
                        </span>
                        <span style={{ color: "var(--emerald)" }}>1.7s FCP</span>
                      </div>
                      <div
                        className="mt-1 h-2 w-1/2 rounded-full"
                        style={{ backgroundColor: "var(--emerald)" }}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div
                    className="rounded-2xl border p-4"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--bg-subtle)",
                    }}
                  >
                    <div className="font-display text-3xl font-bold text-spatial-gradient">
                      +40%
                    </div>
                    <div
                      className="mt-1 text-xs"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      User Engagement Lift
                    </div>
                  </div>
                  <div
                    className="rounded-2xl border p-4"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--bg-subtle)",
                    }}
                  >
                    <div className="font-display text-3xl font-bold text-spatial-gradient">
                      +30%
                    </div>
                    <div
                      className="mt-1 text-xs"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      Team Delivery Velocity
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: INTERACTIVE CLI TERMINAL */}
          {activeTab === "terminal" && (
            <div className="p-5 font-mono text-xs sm:p-7">
              <div
                className="max-h-64 space-y-3 overflow-y-auto rounded-2xl border p-4"
                style={{
                  backgroundColor: "rgba(3, 6, 14, 0.72)",
                  borderColor: "var(--border)",
                  color: "#e2e8f0",
                }}
              >
                {cliHistory.map((entry, idx) => (
                  <div key={idx}>
                    <div className="flex items-center gap-2 text-sky-400">
                      <span>dheeraj@studio:~$</span>
                      <span className="text-white">{entry.cmd}</span>
                    </div>
                    <div className="mt-1 space-y-0.5 pl-4 text-slate-300">
                      {entry.out.map((line, li) => (
                        <div key={li}>{line}</div>
                      ))}
                    </div>
                  </div>
                ))}

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runCommand(cliInput);
                  }}
                  className="flex items-center gap-2 pt-1"
                >
                  <span className="text-emerald-400">dheeraj@studio:~$</span>
                  <input
                    type="text"
                    value={cliInput}
                    onChange={(e) => setCliInput(e.target.value)}
                    placeholder="Type help, projects, stack, impact, contact..."
                    className="flex-1 bg-transparent text-white outline-none"
                  />
                </form>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span style={{ color: "var(--fg-soft)" }}>Quick run:</span>
                {["whoami", "projects", "stack", "impact", "contact", "clear"].map(
                  (preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => runCommand(preset)}
                      className="rounded-full border px-3 py-1 transition-colors hover:border-sky-400/50 hover:cursor-pointer"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--bg-subtle)",
                        color: "var(--fg-muted)",
                      }}
                    >
                      {preset}
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {/* TAB 3: LIVE SVG SYSTEM BLUEPRINT */}
          {activeTab === "blueprint" && (
            <div className="p-5 sm:p-7">
              <div className="grid items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {BLUEPRINT_NODES.map((node) => {
                      const active = selectedNode.id === node.id;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onMouseEnter={() => {
                            playTick(700);
                            setSelectedNode(node);
                          }}
                          onClick={() => {
                            playPop();
                            setSelectedNode(node);
                          }}
                          className="rounded-2xl border p-3.5 text-left transition-all hover:cursor-pointer"
                          style={{
                            borderColor: active ? node.color : "var(--border)",
                            backgroundColor: active
                              ? "var(--bg-subtle-hover)"
                              : "var(--bg-subtle)",
                          }}
                        >
                          <span
                            className="inline-block h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: node.color }}
                          />
                          <div className="mt-2 font-display text-xs font-bold leading-snug">
                            {node.title}
                          </div>
                          <div
                            className="mt-0.5 font-mono text-[10px]"
                            style={{ color: "var(--fg-soft)" }}
                          >
                            {node.role}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Animated Data-Flow Packet SVG */}
                  <svg
                    viewBox="0 0 600 54"
                    className="mt-3 w-full"
                    aria-hidden="true"
                  >
                    <line
                      x1="40"
                      y1="27"
                      x2="560"
                      y2="27"
                      stroke="rgba(148,163,184,0.22)"
                      strokeWidth="2"
                    />
                    <line
                      x1="40"
                      y1="27"
                      x2="560"
                      y2="27"
                      stroke={selectedNode.color}
                      strokeWidth="2.5"
                      className="animate-packet"
                    />
                    {[75, 225, 375, 525].map((cx, i) => (
                      <circle
                        key={cx}
                        cx={cx}
                        cy="27"
                        r="6"
                        fill={BLUEPRINT_NODES[i].color}
                      />
                    ))}
                  </svg>
                </div>

                <div
                  className="rounded-2xl border p-5 lg:col-span-5"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                >
                  <div
                    className="font-mono text-[11px] uppercase tracking-wider"
                    style={{ color: selectedNode.color }}
                  >
                    {selectedNode.role}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold">
                    {selectedNode.title}
                  </h3>
                  <p
                    className="mt-2 text-xs leading-relaxed sm:text-sm"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    {selectedNode.detail}
                  </p>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
