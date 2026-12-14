"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Cpu,
  Layers,
  MessageSquarePlus,
  Palette,
  Printer,
  Radio,
  Sparkles,
  X,
} from "lucide-react";
import {
  FEATURED_PROJECTS,
  MORE_PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { playPop, playTick } from "@/lib/sound";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Real-Time",
  "Enterprise & SaaS",
  "Design & Canvas",
];

/* =========================================================
   4 LIVE INTERACTIVE MINI-APP SANDBOXES
   ========================================================= */
function CircleMatchSandbox({ onInspect }: { onInspect: () => void }) {
  const [vote, setVote] = useState<"YES" | "UNSURE" | "NO">("UNSURE");
  const [messages, setMessages] = useState([
    "System: UNSURE vote detected → Clarification thread #409 spawned.",
    "Aarav: Want to verify relocation timeline before locking YES.",
  ]);
  const [draft, setDraft] = useState("");

  const castVote = (next: "YES" | "UNSURE" | "NO") => {
    playPop();
    setVote(next);
    if (next === "UNSURE") {
      setMessages((m) => [
        ...m.slice(-2),
        "Socket.IO: Validated UNSURE mutation → Clarification thread active.",
      ]);
    } else {
      setMessages((m) => [
        ...m.slice(-2),
        `Router: Direct ${next} vote committed via TanStack Query.`,
      ]);
    }
  };

  return (
    <div className="spatial-card flex flex-col justify-between rounded-3xl p-6">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-indigo-300">
            <MessageSquarePlus className="h-3.5 w-3.5" />
            LIVE MINI-APP · 566 COMMITS
          </span>
          <button
            type="button"
            onClick={onInspect}
            className="inline-flex items-center gap-1 font-mono text-xs hover:underline hover:cursor-pointer"
            style={{ color: "var(--accent)" }}
          >
            Architecture <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <h3 className="mt-3 font-display text-xl font-bold">
          Circle Match — Vote &amp; Clarification Router
        </h3>
        <p className="mt-1 text-xs" style={{ color: "var(--fg-muted)" }}>
          Try casting a vote below — <strong>UNSURE</strong> dynamically routes
          into a real-time Socket.IO clarification thread:
        </p>

        {/* Interactive Vote Controls */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {(["YES", "UNSURE", "NO"] as const).map((v) => {
            const active = vote === v;
            return (
              <button
                key={v}
                type="button"
                onClick={() => castVote(v)}
                className="rounded-xl border py-2 font-mono text-xs font-bold transition-all hover:cursor-pointer"
                style={{
                  borderColor: active ? "#818cf8" : "var(--border)",
                  backgroundColor: active
                    ? "rgba(129, 140, 248, 0.22)"
                    : "var(--bg-subtle)",
                  color: active ? "#c7d2fe" : "var(--fg-muted)",
                }}
              >
                VOTE: {v}
              </button>
            );
          })}
        </div>

        {/* Live Socket Log */}
        <div
          className="mt-3 space-y-1.5 rounded-2xl border p-3 font-mono text-[11px]"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "rgba(3, 6, 14, 0.55)",
            color: "#cbd5e1",
          }}
        >
          {messages.map((m, i) => (
            <div key={i} className="truncate">
              {m}
            </div>
          ))}
          {vote === "UNSURE" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!draft.trim()) return;
                playPop();
                setMessages((m) => [...m.slice(-2), `You: ${draft.trim()}`]);
                setDraft("");
              }}
              className="flex gap-1.5 pt-1"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Reply to clarification thread..."
                className="flex-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] text-white outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-indigo-500 px-2.5 py-1 text-[10px] font-bold text-white hover:cursor-pointer"
              >
                Send
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function StitchCadSandbox({ onInspect }: { onInspect: () => void }) {
  const SWATCHES = ["#38bdf8", "#f43f5e", "#f59e0b", "#34d399", "#a855f7"];
  const [threadColor, setThreadColor] = useState(SWATCHES[0]);
  const [stitchMode, setStitchMode] = useState<"Satin" | "Cross">("Satin");

  return (
    <div className="spatial-card flex flex-col justify-between rounded-3xl p-6">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-pink-300">
            <Palette className="h-3.5 w-3.5" />
            LIVE CAD · 108 COMMITS
          </span>
          <button
            type="button"
            onClick={onInspect}
            className="inline-flex items-center gap-1 font-mono text-xs hover:underline hover:cursor-pointer"
            style={{ color: "var(--accent)" }}
          >
            Architecture <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <h3 className="mt-3 font-display text-xl font-bold">
          Stitch Design Suite — Embroidery Vector Studio
        </h3>
        <p className="mt-1 text-xs" style={{ color: "var(--fg-muted)" }}>
          Click thread spools or toggle stitch pattern to re-render the React 19
          embroidery vector live:
        </p>

        <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border p-4" style={{ borderColor: "var(--border)", backgroundColor: "rgba(3, 6, 14, 0.55)" }}>
          {/* Live SVG Embroidery Crest */}
          <svg viewBox="0 0 100 100" className="h-20 w-20 shrink-0">
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke={threadColor}
              strokeWidth="3"
              strokeDasharray={stitchMode === "Cross" ? "4 3" : "none"}
            />
            {[0, 45, 90, 135].map((deg) => (
              <ellipse
                key={deg}
                cx="50"
                cy="50"
                rx="14"
                ry="34"
                fill="none"
                stroke={threadColor}
                strokeWidth="2.2"
                strokeDasharray={stitchMode === "Cross" ? "3 3" : "none"}
                transform={`rotate(${deg} 50 50)`}
              />
            ))}
            <circle cx="50" cy="50" r="7" fill={threadColor} />
          </svg>

          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2">
              {SWATCHES.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Select thread color ${c}`}
                  onClick={() => {
                    playPop();
                    setThreadColor(c);
                  }}
                  className="h-6 w-6 rounded-full border-2 transition-transform hover:scale-110 hover:cursor-pointer"
                  style={{
                    backgroundColor: c,
                    borderColor: threadColor === c ? "#ffffff" : "transparent",
                  }}
                />
              ))}
            </div>

            <div className="flex items-center gap-2 font-mono text-[11px]">
              {(["Satin", "Cross"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    playPop();
                    setStitchMode(mode);
                  }}
                  className="rounded-lg border px-2.5 py-1 text-white hover:cursor-pointer"
                  style={{
                    borderColor:
                      stitchMode === mode ? threadColor : "rgba(255,255,255,0.15)",
                    backgroundColor:
                      stitchMode === mode ? "rgba(255,255,255,0.12)" : "transparent",
                  }}
                >
                  {mode} ({mode === "Satin" ? "4,280" : "6,140"} pts)
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PrepGuardinSandbox({ onInspect }: { onInspect: () => void }) {
  const ITEMS = [
    { name: "Grilled Herb Bowl", kcal: 420, protein: "38g", carbs: "34g", code: "890142" },
    { name: "Avocado Sourdough", kcal: 310, protein: "11g", carbs: "42g", code: "890278" },
    { name: "Matcha Oat Protein", kcal: 240, protein: "22g", carbs: "19g", code: "890391" },
  ];
  const [idx, setIdx] = useState(0);
  const item = ITEMS[idx];

  return (
    <div className="spatial-card flex flex-col justify-between rounded-3xl p-6">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-amber-300">
            <Printer className="h-3.5 w-3.5" />
            THERMAL STUDIO · 462 COMMITS
          </span>
          <button
            type="button"
            onClick={onInspect}
            className="inline-flex items-center gap-1 font-mono text-xs hover:underline hover:cursor-pointer"
            style={{ color: "var(--accent)" }}
          >
            Architecture <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <h3 className="mt-3 font-display text-xl font-bold">
          PrepGuardin — Thermal Nutrition Label Engine
        </h3>
        <p className="mt-1 text-xs" style={{ color: "var(--fg-muted)" }}>
          Switch kitchen recipes to preview the black-and-white thermal label
          &amp; barcode output:
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {ITEMS.map((it, i) => (
            <button
              key={it.name}
              type="button"
              onClick={() => {
                playPop();
                setIdx(i);
              }}
              className="rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors hover:cursor-pointer"
              style={{
                borderColor: idx === i ? "#f59e0b" : "var(--border)",
                backgroundColor:
                  idx === i ? "rgba(245, 158, 11, 0.2)" : "var(--bg-subtle)",
                color: idx === i ? "#fde68a" : "var(--fg-muted)",
              }}
            >
              {it.name}
            </button>
          ))}
        </div>

        {/* Crisp B&W Thermal Receipt Preview */}
        <div className="mt-3 flex items-center justify-between rounded-xl bg-white p-3.5 font-mono text-slate-950 shadow-inner">
          <div>
            <div className="text-[10px] font-extrabold uppercase tracking-wider">
              {item.name}
            </div>
            <div className="mt-0.5 text-xs font-bold">
              CALORIES: {item.kcal} · PRO {item.protein} · CARB {item.carbs}
            </div>
            <div className="mt-0.5 text-[9px] text-slate-500">
              EXP +72H · SKU #{item.code}
            </div>
          </div>
          <div className="flex h-9 items-end gap-[2px]">
            {[28, 18, 28, 14, 26, 28, 16, 28, 22, 28, 14, 28].map((h, bi) => (
              <span
                key={bi}
                className="w-[2px] bg-slate-950"
                style={{ height: `${h}px` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SafeGuardSandbox({ onInspect }: { onInspect: () => void }) {
  const [sosState, setSosState] = useState<"MONITORING" | "DISPATCHED">(
    "MONITORING"
  );

  const triggerSos = () => {
    playPop();
    setSosState("DISPATCHED");
    setTimeout(() => setSosState("MONITORING"), 3600);
  };

  return (
    <div className="spatial-card flex flex-col justify-between rounded-3xl p-6">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-rose-300">
            <Radio className="h-3.5 w-3.5" />
            GEOSPATIAL SOS · 91 COMMITS
          </span>
          <button
            type="button"
            onClick={onInspect}
            className="inline-flex items-center gap-1 font-mono text-xs hover:underline hover:cursor-pointer"
            style={{ color: "var(--accent)" }}
          >
            Architecture <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <h3 className="mt-3 font-display text-xl font-bold">
          SafeGuard 360 — Trip Radar &amp; Webhook SOS
        </h3>
        <p className="mt-1 text-xs" style={{ color: "var(--fg-muted)" }}>
          Simulate a traveler mobile check-in / SOS webhook dispatch across
          MapLibre &amp; Supabase:
        </p>

        <div
          className="mt-4 flex items-center justify-between gap-3 rounded-2xl border p-4 font-mono text-xs"
          style={{
            borderColor:
              sosState === "DISPATCHED"
                ? "rgba(244, 63, 94, 0.6)"
                : "var(--border)",
            backgroundColor:
              sosState === "DISPATCHED"
                ? "rgba(244, 63, 94, 0.14)"
                : "rgba(3, 6, 14, 0.55)",
          }}
        >
          <div>
            <div className="font-bold text-white">
              {sosState === "DISPATCHED"
                ? "🚨 WEBHOOK + FCM PUSH SENT!"
                : "📍 TRIP #SG-84 · ACTIVE SESSION"}
            </div>
            <div className="mt-1 text-[11px] text-slate-400">
              {sosState === "DISPATCHED"
                ? "Emergency contacts notified via Supabase"
                : "Lat 30.7333° N · Lon 76.7794° E · Restored"}
            </div>
          </div>

          <button
            type="button"
            onClick={triggerSos}
            className="shrink-0 rounded-xl bg-rose-500 px-3.5 py-2 text-[11px] font-bold text-white shadow-lg shadow-rose-500/25 transition-transform hover:scale-105 hover:cursor-pointer"
          >
            {sosState === "DISPATCHED" ? "SENT ✓" : "TEST SOS"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function InteractiveProjectDeck() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const onOpenProject = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const found = FEATURED_PROJECTS.find((p) => p.id === id);
      if (found) setSelectedProject(found);
    };
    window.addEventListener("open-project-modal", onOpenProject);
    return () => window.removeEventListener("open-project-modal", onOpenProject);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const filtered =
    activeCategory === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category.includes(activeCategory));

  const openById = (id: string) => {
    playPop();
    const p = FEATURED_PROJECTS.find((x) => x.id === id);
    if (p) setSelectedProject(p);
  };

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Title */}
        <div className="text-center">
          <div
            className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 font-mono text-[11px] uppercase tracking-widest"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--bg-subtle)",
              color: "var(--accent)",
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Interactive Product Playground
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Don&apos;t Just Read Bullet Points —{" "}
            <span className="text-spatial-gradient">Test Drive My Work.</span>
          </h2>
          <p
            className="mx-auto mt-3 max-w-2xl text-sm sm:text-base"
            style={{ color: "var(--fg-muted)" }}
          >
            Interact with 4 live mini-sandboxes modeled directly after features
            I engineered in production, then explore all{" "}
            <strong style={{ color: "var(--fg)" }}>18+ shipped platforms</strong>{" "}
            below.
          </p>
        </div>

        {/* 4 LIVE INTERACTIVE MINI-APP SANDBOXES */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <CircleMatchSandbox onInspect={() => openById("circle-match")} />
          <StitchCadSandbox onInspect={() => openById("stitch-design-suite")} />
          <PrepGuardinSandbox onInspect={() => openById("prep-food-labeling")} />
          <SafeGuardSandbox onInspect={() => openById("safeguard-360")} />
        </div>

        {/* Filterable Full Case Study Deck */}
        <div className="mt-20 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              All Flagship Case Studies ({FEATURED_PROJECTS.length})
            </h3>
            <p className="mt-1 text-xs sm:text-sm" style={{ color: "var(--fg-muted)" }}>
              Click any system to inspect its problem statement, architecture,
              and shipped deliverables.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onMouseEnter={() => playTick(660)}
                  onClick={() => {
                    playPop();
                    setActiveCategory(cat);
                  }}
                  className="rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all hover:cursor-pointer"
                  style={{
                    backgroundColor: active
                      ? "var(--accent)"
                      : "var(--bg-subtle)",
                    borderColor: active ? "var(--accent)" : "var(--border)",
                    color: active ? "#020617" : "var(--fg-muted)",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.button
                key={project.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22 }}
                onMouseEnter={() => playTick(620)}
                onClick={() => {
                  playPop();
                  setSelectedProject(project);
                }}
                className="spatial-card group flex flex-col justify-between rounded-3xl p-6 text-left hover:-translate-y-1 hover:cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--bg-subtle)",
                        color: "var(--fg-muted)",
                      }}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: project.accentColor }}
                      />
                      {project.highlightMetric}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: "var(--accent)" }}
                    />
                  </div>

                  <h4 className="mt-4 font-display text-lg font-bold tracking-tight">
                    {project.title}
                  </h4>
                  <p
                    className="mt-1 text-xs font-medium"
                    style={{ color: "var(--accent)" }}
                  >
                    {project.subtitle}
                  </p>
                  <p
                    className="mt-3 line-clamp-3 text-xs leading-relaxed sm:text-sm"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    {project.summary}
                  </p>
                </div>

                <div
                  className="mt-5 flex flex-wrap gap-1.5 border-t pt-4"
                  style={{ borderColor: "var(--border)" }}
                >
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full px-2.5 py-0.5 font-mono text-[10px]"
                      style={{
                        backgroundColor: "var(--bg-subtle)",
                        color: "var(--fg-muted)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Extended Shipped Archive */}
        <div className="mt-16">
          <h3 className="font-display text-xl font-bold tracking-tight">
            Extended Production Archive ({MORE_PROJECTS.length} More Systems)
          </h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MORE_PROJECTS.map((item) => (
              <div
                key={item.title}
                className="spatial-card flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display text-sm font-bold leading-snug">
                      {item.title}
                    </h4>
                    {item.badge && (
                      <span
                        className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9px] font-bold"
                        style={{
                          backgroundColor:
                            item.badge === "Rising Star Award"
                              ? "rgba(245, 158, 11, 0.2)"
                              : "var(--bg-subtle)",
                          color:
                            item.badge === "Rising Star Award"
                              ? "#fbbf24"
                              : "var(--fg-muted)",
                        }}
                      >
                        {item.badge === "Rising Star Award" && (
                          <Award className="h-2.5 w-2.5" />
                        )}
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p
                    className="mt-2 text-xs leading-relaxed"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    {item.tagline}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1">
                  {item.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-md px-1.5 py-0.5 font-mono text-[10px]"
                      style={{
                        backgroundColor: "var(--bg-subtle)",
                        color: "var(--fg-soft)",
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Spatial Glass Case Study Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="spatial-case-title"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 270, damping: 28 }}
              className="h-full w-full max-w-2xl overflow-y-auto border-l p-6 sm:p-9"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-strong)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="flex items-center justify-between border-b pb-4"
                style={{ borderColor: "var(--border)" }}
              >
                <span
                  className="font-mono text-xs uppercase tracking-wider"
                  style={{ color: "var(--accent)" }}
                >
                  System Architecture · {selectedProject.period}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close"
                  className="flex h-9 w-9 items-center justify-center rounded-full border hover:cursor-pointer"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6">
                <span
                  className="inline-block rounded-full border px-3 py-1 font-mono text-xs font-semibold"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: "var(--bg-subtle)",
                    color: "var(--accent)",
                  }}
                >
                  {selectedProject.highlightMetric} · {selectedProject.role}
                </span>

                <h3
                  id="spatial-case-title"
                  className="mt-3 font-display text-2xl font-bold sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
                <p
                  className="mt-1 text-sm"
                  style={{ color: "var(--fg-muted)" }}
                >
                  {selectedProject.subtitle}
                </p>
              </div>

              <p
                className="mt-5 text-sm leading-relaxed"
                style={{ color: "var(--fg-muted)" }}
              >
                {selectedProject.summary}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div
                  className="rounded-2xl border p-4"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider">
                    <Layers
                      className="h-3.5 w-3.5"
                      style={{ color: "var(--accent)" }}
                    />
                    Problem
                  </div>
                  <p
                    className="mt-2 text-xs leading-relaxed"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    {selectedProject.problem}
                  </p>
                </div>

                <div
                  className="rounded-2xl border p-4"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider">
                    <Cpu
                      className="h-3.5 w-3.5"
                      style={{ color: "var(--accent)" }}
                    />
                    Architecture
                  </div>
                  <p
                    className="mt-2 text-xs leading-relaxed"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    {selectedProject.architecture}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider">
                  Key Deliverables
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.keyFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: "var(--emerald)" }}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider">
                  Outcome &amp; Impact
                </h4>
                <div className="mt-2.5 space-y-2">
                  {selectedProject.impact.map((imp) => (
                    <div
                      key={imp}
                      className="rounded-2xl border px-4 py-2.5 text-xs font-medium"
                      style={{
                        borderColor: "rgba(52, 211, 153, 0.35)",
                        backgroundColor: "rgba(52, 211, 153, 0.1)",
                      }}
                    >
                      {imp}
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="mt-6 flex flex-wrap gap-1.5 border-t pt-5"
                style={{ borderColor: "var(--border)" }}
              >
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border px-3 py-1 font-mono text-xs"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--bg-subtle)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
