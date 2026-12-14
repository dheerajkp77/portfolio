"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  Globe,
  Layers,
  MapPin,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/portfolio";

const CORE_PILLS = [
  "React 19",
  "Next.js (SSR/SSG)",
  "TypeScript",
  "Redux Toolkit",
  "TanStack Query",
  "Zustand",
  "Socket.IO",
  "Node.js & Express",
  "PostgreSQL",
  "MongoDB",
  "Docker",
];

export function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      className="relative overflow-hidden border-b"
      style={{ borderColor: "var(--border)" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-60"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div
              className="mb-6 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium"
              style={{
                backgroundColor: "var(--emerald-soft)",
                borderColor: "var(--emerald-border)",
                color: "var(--emerald)",
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--emerald)" }}
              />
              {PROFILE.availability}
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
              Frontend &amp; Full-Stack Engineer building{" "}
              <span style={{ color: "var(--accent)" }}>scalable web</span>{" "}
              applications.
            </h1>

            <p
              className="mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: "var(--fg-muted)" }}
            >
              I&apos;m <strong style={{ color: "var(--fg)" }}>{PROFILE.name}</strong>,
              a software developer with 4+ years of experience crafting
              high-performance React.js, Next.js, TypeScript, and Node.js
              products — from custom scheduling engines to real-time messaging
              and enterprise SaaS platforms.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-92"
                style={{ backgroundColor: "var(--accent)" }}
              >
                View Selected Work
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#gantt-demo"
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-strong)",
                  color: "var(--fg)",
                }}
              >
                <Layers className="h-4 w-4" style={{ color: "var(--accent)" }} />
                Interactive Gantt Demo
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors hover:cursor-pointer"
                style={{
                  backgroundColor: "var(--bg-subtle)",
                  borderColor: "var(--border)",
                  color: "var(--fg-muted)",
                }}
              >
                {copied ? (
                  <>
                    <Check
                      className="h-4 w-4"
                      style={{ color: "var(--emerald)" }}
                    />
                    <span style={{ color: "var(--emerald)" }}>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <div
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium"
              style={{ color: "var(--fg-soft)" }}
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {PROFILE.location}
              </span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:underline"
                style={{ color: "var(--fg-muted)" }}
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                github.com/{PROFILE.handle}
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:underline"
                style={{ color: "var(--fg-muted)" }}
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                linkedin.com/in/{PROFILE.handle}
              </a>
              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 transition-colors hover:underline"
                style={{ color: "var(--fg-muted)" }}
              >
                <FileText className="h-3.5 w-3.5" />
                Printable Resume
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="pro-card overflow-hidden rounded-2xl">
              <div
                className="h-1 w-full"
                style={{ backgroundColor: "var(--accent)" }}
              />

              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-display text-lg font-bold">
                      {PROFILE.name}
                    </div>
                    <div
                      className="text-sm"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      {PROFILE.role} · {PROFILE.tagline}
                    </div>
                  </div>
                  <span
                    className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[11px]"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      borderColor: "var(--accent-border)",
                      color: "var(--accent)",
                    }}
                  >
                    <Globe className="h-3 w-3" />
                    {PROFILE.domain}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {PROFILE.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border p-4"
                      style={{
                        backgroundColor: "var(--bg-subtle)",
                        borderColor: "var(--border)",
                      }}
                    >
                      <div
                        className="font-display text-2xl font-extrabold tracking-tight"
                        style={{ color: "var(--fg)" }}
                      >
                        {stat.value}
                      </div>
                      <div
                        className="mt-0.5 text-xs font-medium"
                        style={{ color: "var(--fg-muted)" }}
                      >
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className="mt-6 border-t pt-5"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div
                    className="text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: "var(--fg-soft)" }}
                  >
                    Core Production Stack
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {CORE_PILLS.map((pill) => (
                      <span
                        key={pill}
                        className="rounded-md border px-2.5 py-1 text-xs font-medium"
                        style={{
                          backgroundColor: "var(--bg-subtle)",
                          borderColor: "var(--border)",
                          color: "var(--fg-muted)",
                        }}
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
