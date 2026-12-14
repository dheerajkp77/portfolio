"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  Check,
  Command,
  Copy,
  FileText,
  FolderGit2,
  Layers,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { FEATURED_PROJECTS, PROFILE } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";

interface ActionItem {
  id: string;
  label: string;
  group: "Navigate" | "Projects" | "Actions";
  hint?: string;
  icon: typeof Terminal;
  run: () => void;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copiedToast, setCopiedToast] = useState(false);
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  const actions = useMemo<ActionItem[]>(() => {
    const jump = (hash: string) => {
      setOpen(false);
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    const base: ActionItem[] = [
      {
        id: "nav-projects",
        label: "Featured Projects & Case Studies",
        group: "Navigate",
        hint: "#projects",
        icon: FolderGit2,
        run: () => jump("#projects"),
      },
      {
        id: "nav-gantt",
        label: "Interactive Gantt Chart Demo",
        group: "Navigate",
        hint: "#gantt-demo",
        icon: Layers,
        run: () => jump("#gantt-demo"),
      },
      {
        id: "nav-exp",
        label: "Professional Experience",
        group: "Navigate",
        hint: "#experience",
        icon: Briefcase,
        run: () => jump("#experience"),
      },
      {
        id: "nav-skills",
        label: "Skills & Architecture Stack",
        group: "Navigate",
        hint: "#skills",
        icon: Terminal,
        run: () => jump("#skills"),
      },
      {
        id: "nav-contact",
        label: "Contact Dheeraj",
        group: "Navigate",
        hint: "#contact",
        icon: Mail,
        run: () => jump("#contact"),
      },
      {
        id: "act-resume",
        label: "Open Printable ATS Resume",
        group: "Actions",
        hint: "/resume",
        icon: FileText,
        run: () => {
          setOpen(false);
          router.push("/resume");
        },
      },
      {
        id: "act-email",
        label: `Copy Email (${PROFILE.email})`,
        group: "Actions",
        hint: "Clipboard",
        icon: copiedToast ? Check : Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopiedToast(true);
            setTimeout(() => setCopiedToast(false), 1800);
          } catch {
            window.location.href = `mailto:${PROFILE.email}`;
          }
          setOpen(false);
        },
      },
      {
        id: "act-theme",
        label: `Switch to ${theme === "light" ? "Dark" : "Light"} Theme`,
        group: "Actions",
        hint: "Theme",
        icon: theme === "light" ? Moon : Sun,
        run: () => {
          toggleTheme();
          setOpen(false);
        },
      },
    ];

    const projectActions: ActionItem[] = FEATURED_PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      group: "Projects",
      hint: p.highlightMetric,
      icon: FolderGit2,
      run: () => {
        setOpen(false);
        window.dispatchEvent(
          new CustomEvent("open-project-modal", { detail: p.id })
        );
      },
    }));

    return [...base, ...projectActions];
  }, [copiedToast, router, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        (a.hint && a.hint.toLowerCase().includes(q)) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/45 px-4 pt-[12vh] backdrop-blur-xs no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Quick search"
      onClick={() => setOpen(false)}
    >
      <div
        className="spatial-window w-full max-w-xl overflow-hidden rounded-3xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-3 border-b px-4 py-3.5"
          style={{ borderColor: "var(--border)" }}
        >
          <Search
            className="h-4 w-4 shrink-0"
            style={{ color: "var(--accent)" }}
          />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, sections, or actions..."
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: "var(--fg)" }}
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-lg border p-1 hover:cursor-pointer"
            style={{
              borderColor: "var(--border)",
              color: "var(--fg-soft)",
            }}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div
              className="py-10 text-center text-xs"
              style={{ color: "var(--fg-soft)" }}
            >
              No matching results for &quot;{query}&quot;
            </div>
          ) : (
            (["Navigate", "Actions", "Projects"] as const).map((group) => {
              const items = filtered.filter((f) => f.group === group);
              if (items.length === 0) return null;
              return (
                <div key={group} className="mb-2 last:mb-0">
                  <div
                    className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: "var(--fg-soft)" }}
                  >
                    {group}
                  </div>
                  <div className="space-y-0.5">
                    {items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={item.run}
                          className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-blue-600/8 hover:cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5 truncate">
                            <Icon
                              className="h-4 w-4 shrink-0"
                              style={{ color: "var(--accent)" }}
                            />
                            <span className="truncate">{item.label}</span>
                          </span>
                          {item.hint && (
                            <span
                              className="ml-3 shrink-0 font-mono text-[11px]"
                              style={{ color: "var(--fg-soft)" }}
                            >
                              {item.hint}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div
          className="flex items-center justify-between border-t px-4 py-2.5 font-mono text-[11px]"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--bg-subtle)",
            color: "var(--fg-soft)",
          }}
        >
          <span className="inline-flex items-center gap-1.5">
            <Command className="h-3 w-3" /> {PROFILE.domain}
          </span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
