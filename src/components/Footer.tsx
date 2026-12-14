import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer
      className="border-t py-8 pb-24 no-print"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs sm:flex-row sm:px-6 lg:px-8">
        <div style={{ color: "var(--fg-soft)" }}>
          © 2026 {PROFILE.name} ·{" "}
          <span className="font-medium" style={{ color: "var(--fg-muted)" }}>
            {PROFILE.domain}
          </span>
        </div>

        <div
          className="flex flex-wrap items-center gap-5 font-medium"
          style={{ color: "var(--fg-muted)" }}
        >
          <a href="#projects" className="hover:underline">
            Projects
          </a>
          <a href="#gantt-demo" className="hover:underline">
            Gantt Demo
          </a>
          <Link href="/resume" className="hover:underline">
            Resume
          </Link>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
