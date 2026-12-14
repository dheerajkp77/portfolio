"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import {
  EDUCATION,
  EXPERIENCES,
  FEATURED_PROJECTS,
  PROFILE,
  SKILL_GROUPS,
} from "@/data/portfolio";

export default function ResumePage() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      {/* Top Action Bar (hidden when printing) */}
      <div className="mx-auto mb-6 flex max-w-4xl items-center justify-between no-print">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors"
          style={{
            backgroundColor: "var(--bg-elevated)",
            borderColor: "var(--border)",
            color: "var(--fg-muted)",
          }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-zinc-950 transition-opacity hover:opacity-90 hover:cursor-pointer"
          style={{ backgroundColor: "var(--accent)" }}
        >
          <Printer className="h-3.5 w-3.5" />
          Print / Save PDF
        </button>
      </div>

      {/* Printable Resume Sheet */}
      <article className="mx-auto max-w-4xl rounded-2xl border bg-white p-8 text-zinc-900 shadow-xl sm:p-12 print:border-0 print:p-0 print:shadow-none">
        <header className="border-b border-zinc-200 pb-5 text-center">
          <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-950">
            {PROFILE.name.toUpperCase()}
          </h1>
          <p className="mt-1 text-sm font-semibold text-zinc-700">
            {PROFILE.role} | {PROFILE.tagline}
          </p>
          <p className="mt-2 text-xs text-zinc-600">
            {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
          </p>
          <p className="mt-1 text-xs text-zinc-600">
            linkedin.com/in/{PROFILE.handle} · github.com/{PROFILE.handle}
          </p>
        </header>

        <section className="mt-6">
          <h2 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
            Professional Summary
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-zinc-700">
            {PROFILE.summary}
          </p>
        </section>

        <section className="mt-6">
          <h2 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
            Technical Skills
          </h2>
          <div className="mt-2 space-y-1.5 text-xs text-zinc-700">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title}>
                <strong className="text-zinc-900">{group.title}:</strong>{" "}
                {group.skills.join(", ")}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
            Professional Experience
          </h2>
          <div className="mt-3 space-y-4">
            {EXPERIENCES.map((exp) => (
              <div key={`${exp.company}-${exp.period}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xs font-bold text-zinc-950">
                    {exp.role} | {exp.company}, {exp.location}
                  </h3>
                  <span className="text-xs font-medium text-zinc-600">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-zinc-700">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
            Selected Projects &amp; Achievements
          </h2>
          <div className="mt-2.5 space-y-2 text-xs leading-relaxed text-zinc-700">
            {FEATURED_PROJECTS.slice(0, 6).map((p) => (
              <div key={p.id}>
                <strong className="text-zinc-950">
                  {p.title} ({p.stack.slice(0, 3).join(", ")})
                </strong>{" "}
                | {p.summary}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
            Education
          </h2>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-xs">
            <div>
              <strong className="text-zinc-950">{EDUCATION.degree}</strong>
              <div className="text-zinc-700">{EDUCATION.institution}</div>
            </div>
            <span className="font-medium text-zinc-600">
              {EDUCATION.period}
            </span>
          </div>
        </section>
      </article>
    </div>
  );
}
