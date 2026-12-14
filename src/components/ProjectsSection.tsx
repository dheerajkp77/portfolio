"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Cpu,
  Layers,
  X,
} from "lucide-react";
import {
  FEATURED_PROJECTS,
  MORE_PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Real-Time",
  "Enterprise & SaaS",
  "Design & Canvas",
];

export function ProjectsSection() {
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

  const flagship = activeCategory === "All" ? filtered.slice(0, 2) : [];
  const gridItems = activeCategory === "All" ? filtered.slice(2) : filtered;

  return (
    <section
      id="projects"
      className="border-b py-16 sm:py-24"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg-subtle)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--accent)" }}
            >
              Selected Work
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Featured Projects &amp; Case Studies
            </h2>
            <p
              className="mt-2 max-w-2xl text-sm sm:text-base"
              style={{ color: "var(--fg-muted)" }}
            >
              Production web applications shipped across enterprise coaching,
              real-time messaging, custom scheduling, food-tech, geospatial
              safety, and GAAP accounting. Select any project to read the full
              architecture breakdown.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className="rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors hover:cursor-pointer"
                  style={{
                    backgroundColor: active
                      ? "var(--accent)"
                      : "var(--bg-card)",
                    borderColor: active ? "var(--accent)" : "var(--border)",
                    color: active ? "#ffffff" : "var(--fg-muted)",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {flagship.length > 0 && (
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {flagship.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                className="pro-card-hover group flex flex-col justify-between rounded-2xl p-6 text-left sm:p-7 hover:cursor-pointer"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        borderColor: "var(--accent-border)",
                        color: "var(--accent)",
                      }}
                    >
                      {project.highlightMetric}
                    </span>
                    <span
                      className="font-mono text-xs"
                      style={{ color: "var(--fg-soft)" }}
                    >
                      {project.period}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight">
                    {project.title}
                  </h3>
                  <p
                    className="mt-1 text-sm font-medium"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    {project.subtitle}
                  </p>

                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    {project.summary}
                  </p>
                </div>

                <div
                  className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md px-2.5 py-1 text-xs font-medium"
                        style={{
                          backgroundColor: "var(--bg-muted)",
                          color: "var(--fg-muted)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span
                    className="inline-flex items-center gap-1 text-xs font-semibold"
                    style={{ color: "var(--accent)" }}
                  >
                    Case Study
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {gridItems.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="pro-card-hover group flex flex-col justify-between rounded-2xl p-6 text-left hover:cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
                    style={{
                      backgroundColor: "var(--bg-subtle)",
                      borderColor: "var(--border)",
                      color: "var(--fg-muted)",
                    }}
                  >
                    {project.highlightMetric}
                  </span>

                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: "var(--fg-soft)" }}
                  />
                </div>

                <h3 className="mt-4 font-display text-lg font-bold tracking-tight">
                  {project.title}
                </h3>
                <p
                  className="mt-1 text-xs font-medium"
                  style={{ color: "var(--accent)" }}
                >
                  {project.subtitle}
                </p>

                <p
                  className="mt-3 line-clamp-3 text-sm leading-relaxed"
                  style={{ color: "var(--fg-muted)" }}
                >
                  {project.summary}
                </p>
              </div>

              <div
                className="mt-5 border-t pt-4"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md px-2 py-0.5 text-[11px] font-medium"
                      style={{
                        backgroundColor: "var(--bg-muted)",
                        color: "var(--fg-muted)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 4 && (
                    <span
                      className="px-1.5 py-0.5 text-[11px]"
                      style={{ color: "var(--fg-soft)" }}
                    >
                      +{project.stack.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-16">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-xl font-bold tracking-tight">
              Additional Shipped Products
            </h3>
            <span className="text-xs font-medium" style={{ color: "var(--fg-soft)" }}>
              {MORE_PROJECTS.length} more client builds
            </span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MORE_PROJECTS.map((item) => (
              <div
                key={item.title}
                className="pro-card flex flex-col justify-between rounded-xl p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display text-sm font-bold leading-snug">
                      {item.title}
                    </h4>
                    {item.badge && (
                      <span
                        className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
                        style={{
                          backgroundColor:
                            item.badge === "Rising Star Award"
                              ? "var(--amber-soft)"
                              : "var(--bg-muted)",
                          color:
                            item.badge === "Rising Star Award"
                              ? "var(--amber)"
                              : "var(--fg-muted)",
                        }}
                      >
                        {item.badge === "Rising Star Award" && (
                          <Award className="h-3 w-3" />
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
                      className="rounded px-1.5 py-0.5 text-[10px] font-medium"
                      style={{
                        backgroundColor: "var(--bg-muted)",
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

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 30 }}
              className="h-full w-full max-w-2xl overflow-y-auto border-l p-6 shadow-2xl sm:p-8"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="flex items-center justify-between border-b pb-4"
                style={{ borderColor: "var(--border)" }}
              >
                <span
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--accent)" }}
                >
                  Architecture Case Study · {selectedProject.period}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors hover:cursor-pointer"
                  style={{
                    backgroundColor: "var(--bg-subtle)",
                    borderColor: "var(--border)",
                    color: "var(--fg-muted)",
                  }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className="rounded-full border px-2.5 py-0.5 font-semibold"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      borderColor: "var(--accent-border)",
                      color: "var(--accent)",
                    }}
                  >
                    {selectedProject.highlightMetric}
                  </span>
                  <span style={{ color: "var(--fg-soft)" }}>
                    {selectedProject.role}
                  </span>
                </div>

                <h3
                  id="case-study-title"
                  className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
                <p
                  className="mt-1 text-sm font-medium"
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
                  className="rounded-xl border p-4"
                  style={{
                    backgroundColor: "var(--bg-subtle)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider">
                    <Layers
                      className="h-3.5 w-3.5"
                      style={{ color: "var(--accent)" }}
                    />
                    Problem Context
                  </div>
                  <p
                    className="mt-2 text-xs leading-relaxed"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    {selectedProject.problem}
                  </p>
                </div>

                <div
                  className="rounded-xl border p-4"
                  style={{
                    backgroundColor: "var(--bg-subtle)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider">
                    <Cpu
                      className="h-3.5 w-3.5"
                      style={{ color: "var(--accent)" }}
                    />
                    Technical Architecture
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
                        style={{ color: "var(--accent)" }}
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
                      className="rounded-xl border px-3.5 py-2.5 text-xs font-medium"
                      style={{
                        backgroundColor: "var(--emerald-soft)",
                        borderColor: "var(--emerald-border)",
                        color: "var(--fg)",
                      }}
                    >
                      {imp}
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="mt-6 border-t pt-5"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border px-2.5 py-1 text-xs font-medium"
                      style={{
                        backgroundColor: "var(--bg-subtle)",
                        borderColor: "var(--border)",
                        color: "var(--fg-muted)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
