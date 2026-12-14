"use client";

import { useState } from "react";
import Link from "next/link";
import { Command, FileText, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Gantt Demo", href: "#gantt-demo" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const openCmd = () => window.dispatchEvent(new Event("open-command-palette"));

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md no-print"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg) 86%, transparent)",
        borderColor: "var(--border)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg font-display text-sm font-bold text-white"
            style={{ backgroundColor: "var(--accent)" }}
          >
            D
          </span>
          <div className="leading-tight">
            <div className="font-display text-sm font-bold tracking-tight">
              Dheeraj
            </div>
            <div
              className="font-mono text-[10px]"
              style={{ color: "var(--fg-soft)" }}
            >
              dheeraj.digismartz.in
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium transition-colors hover:bg-blue-600/8 hover:text-blue-600"
              style={{ color: "var(--fg-muted)" }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCmd}
            aria-label="Open quick search"
            className="hidden items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-colors hover:cursor-pointer sm:inline-flex"
            style={{
              backgroundColor: "var(--bg-subtle)",
              borderColor: "var(--border)",
              color: "var(--fg-soft)",
            }}
          >
            <Command className="h-3 w-3" />K
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors hover:cursor-pointer"
            style={{
              backgroundColor: "var(--bg-subtle)",
              borderColor: "var(--border)",
              color: "var(--fg-muted)",
            }}
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

          <Link
            href="/resume"
            className="hidden items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-opacity hover:opacity-92 sm:inline-flex"
            style={{ backgroundColor: "var(--accent)" }}
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border md:hidden"
            style={{
              backgroundColor: "var(--bg-subtle)",
              borderColor: "var(--border)",
              color: "var(--fg)",
            }}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="border-t px-4 py-4 md:hidden"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium"
                style={{ color: "var(--fg-muted)" }}
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/resume"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-white"
              style={{ backgroundColor: "var(--accent)" }}
            >
              <FileText className="h-4 w-4" />
              View Printable Resume
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
