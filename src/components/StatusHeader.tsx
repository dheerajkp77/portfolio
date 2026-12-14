"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Command,
  FileText,
  Moon,
  Sun,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { PROFILE } from "@/data/portfolio";
import { isSoundEnabled, playPop, setSoundEnabled } from "@/lib/sound";

export function StatusHeader() {
  const { theme, toggleTheme } = useTheme();
  const [ist, setIst] = useState("IST");
  const [sfx, setSfx] = useState(() => isSoundEnabled());

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIst(`${formatted} IST`);
      } catch {
        setIst("IST");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const handleToggleSfx = () => {
    const next = !sfx;
    setSfx(next);
    setSoundEnabled(next);
    if (next) playPop();
  };

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6 no-print pointer-events-none">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        {/* Left Floating VisionOS Identity Pill */}
        <Link
          href="/"
          onClick={() => playPop()}
          className="spatial-window pointer-events-auto inline-flex items-center gap-2.5 rounded-full px-3.5 py-2 transition-transform hover:scale-[1.02]"
        >
          <span
            className="flex h-7 w-7 items-center justify-center rounded-full font-display text-xs font-bold text-slate-950"
            style={{
              background: "linear-gradient(135deg, #38bdf8, #a5b4fc)",
            }}
          >
            DK
          </span>
          <span className="font-mono text-xs font-semibold tracking-tight">
            {PROFILE.domain}
          </span>
          <span
            className="hidden items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[10px] sm:inline-flex"
            style={{
              backgroundColor: "rgba(52, 211, 153, 0.14)",
              color: "var(--emerald)",
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: "var(--emerald)" }}
            />
            Online
          </span>
        </Link>

        {/* Right Floating VisionOS Controls Pill */}
        <div className="spatial-window pointer-events-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5">
          <span
            className="hidden px-2 font-mono text-[11px] md:inline"
            style={{ color: "var(--fg-muted)" }}
          >
            {ist}
          </span>

          <button
            type="button"
            onClick={() => {
              playPop();
              window.dispatchEvent(new Event("open-command-palette"));
            }}
            aria-label="Open command palette"
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[11px] transition-colors hover:bg-white/10 hover:cursor-pointer"
            style={{ color: "var(--fg-muted)" }}
          >
            <Command className="h-3 w-3" style={{ color: "var(--accent)" }} />K
          </button>

          <button
            type="button"
            onClick={handleToggleSfx}
            aria-label="Toggle tactile UI sounds"
            title={sfx ? "UI Sounds On" : "UI Sounds Muted"}
            className="flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-white/10 hover:cursor-pointer"
            style={{ color: sfx ? "var(--accent)" : "var(--fg-soft)" }}
          >
            {sfx ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              playPop();
              toggleTheme();
            }}
            aria-label="Toggle theme"
            className="flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-white/10 hover:cursor-pointer"
            style={{ color: "var(--fg-muted)" }}
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>

          <Link
            href="/resume"
            onClick={() => playPop()}
            className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-slate-950 transition-transform hover:scale-105"
            style={{
              background: "linear-gradient(120deg, #38bdf8, #a5b4fc)",
            }}
          >
            <FileText className="h-3 w-3" />
            <span className="hidden sm:inline">Resume</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
