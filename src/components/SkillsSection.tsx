import { Database, LayoutGrid, Server, Sparkles } from "lucide-react";
import { SKILL_GROUPS, type SkillGroup } from "@/data/portfolio";

const ICON_MAP: Record<SkillGroup["icon"], typeof LayoutGrid> = {
  layout: LayoutGrid,
  database: Database,
  server: Server,
  sparkles: Sparkles,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b py-16 sm:py-24"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--accent)" }}
          >
            Technical Expertise
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Skills &amp; Architecture Stack
          </h2>
          <p
            className="mt-2 text-sm sm:text-base"
            style={{ color: "var(--fg-muted)" }}
          >
            Production-tested across React, Next.js, TypeScript, and Node.js
            systems — from component architecture and state caching to real-time
            WebSockets and Dockerized deployments.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => {
            const Icon = ICON_MAP[group.icon];
            return (
              <div key={group.title} className="pro-card rounded-2xl p-6">
                <div className="flex items-start gap-3.5">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      borderColor: "var(--accent-border)",
                      color: "var(--accent)",
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold tracking-tight">
                      {group.title}
                    </h3>
                    <p
                      className="mt-0.5 text-xs"
                      style={{ color: "var(--fg-soft)" }}
                    >
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border px-3 py-1.5 text-xs font-medium"
                      style={{
                        backgroundColor: "var(--bg-subtle)",
                        borderColor: "var(--border)",
                        color: "var(--fg)",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
