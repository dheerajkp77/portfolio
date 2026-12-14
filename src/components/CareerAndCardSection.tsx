"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Check,
  Copy,
  GraduationCap,
  MapPin,
  RotateCw,
  Send,
  Sparkles,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { AWARDS, EDUCATION, EXPERIENCES, PROFILE } from "@/data/portfolio";
import { playPop, playTick } from "@/lib/sound";

export function CareerAndCardSection() {
  const [eraIdx, setEraIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const activeExp = EXPERIENCES[eraIdx];

  const copyText = async (key: string, val: string, e: React.MouseEvent) => {
    e.stopPropagation();
    playPop();
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Ignore clipboard fallback
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    playPop();
    const subject = encodeURIComponent(
      `[dheeraj.digismartz.in] Opportunity from ${name.trim() || "Hiring Team"}`
    );
    const body = encodeURIComponent(
      `Hi Dheeraj,\n\n${message.trim()}\n\nBest,\n${name.trim()}\n${email.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      {/* INTERACTIVE ERA CAREER JOURNEY */}
      <section id="experience" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <div
              className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 font-mono text-[11px] uppercase tracking-widest"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg-subtle)",
                color: "var(--accent)",
              }}
            >
              <Briefcase className="h-3.5 w-3.5" />
              Career Chapters (2022 – 2026)
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
              4+ Years of{" "}
              <span className="text-spatial-gradient">Relentless Shipping.</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Era Selector Rail */}
            <div className="space-y-3 lg:col-span-4">
              {EXPERIENCES.map((exp, idx) => {
                const active = eraIdx === idx;
                return (
                  <button
                    key={exp.company}
                    type="button"
                    onMouseEnter={() => playTick(660)}
                    onClick={() => {
                      playPop();
                      setEraIdx(idx);
                    }}
                    className="spatial-card w-full rounded-2xl p-4 text-left transition-all hover:cursor-pointer"
                    style={{
                      borderColor: active ? "var(--accent)" : "var(--border)",
                    }}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span
                        style={{
                          color: active ? "var(--accent)" : "var(--fg-soft)",
                        }}
                      >
                        {exp.period}
                      </span>
                      {exp.current && (
                        <span
                          className="rounded-full px-2 py-0.5 text-[10px] font-bold"
                          style={{
                            backgroundColor: "rgba(52, 211, 153, 0.16)",
                            color: "var(--emerald)",
                          }}
                        >
                          CURRENT
                        </span>
                      )}
                    </div>
                    <div className="mt-1 font-display text-base font-bold">
                      {exp.company}
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      {exp.role} · {exp.location}
                    </div>
                  </button>
                );
              })}

              {/* Education & Awards Mini-Panel */}
              <div className="spatial-card rounded-2xl p-4">
                <div
                  className="flex items-center gap-1.5 font-mono text-[11px] uppercase"
                  style={{ color: "var(--accent)" }}
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  {EDUCATION.period}
                </div>
                <div className="mt-1 font-display text-sm font-bold">
                  {EDUCATION.degree}
                </div>
                <div
                  className="mt-0.5 text-xs"
                  style={{ color: "var(--fg-muted)" }}
                >
                  {EDUCATION.institution}
                </div>

                <div
                  className="mt-3 flex flex-wrap gap-1.5 border-t pt-3"
                  style={{ borderColor: "var(--border)" }}
                >
                  {AWARDS.map((a) => (
                    <span
                      key={a.title}
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold"
                      style={{
                        backgroundColor: "rgba(245, 158, 11, 0.16)",
                        color: "#fbbf24",
                      }}
                    >
                      <Award className="h-3 w-3" />
                      {a.title}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Active Era Spotlight Stage */}
            <div className="lg:col-span-8">
              <motion.div
                key={activeExp.company}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="spatial-window flex h-full flex-col justify-between rounded-3xl p-6 sm:p-9"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono text-xs font-semibold"
                      style={{ color: "var(--accent)" }}
                    >
                      {activeExp.period}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 font-mono text-xs"
                      style={{ color: "var(--fg-soft)" }}
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      {activeExp.location}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                    {activeExp.role} — {activeExp.company}
                  </h3>
                  <p
                    className="mt-2 text-sm leading-relaxed"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    {activeExp.summary}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {activeExp.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-3 text-sm leading-relaxed"
                        style={{ color: "var(--fg-muted)" }}
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: "var(--accent)" }}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="mt-8 flex flex-wrap gap-2 border-t pt-5"
                  style={{ borderColor: "var(--border)" }}
                >
                  {activeExp.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border px-3 py-1 font-mono text-xs"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--bg-subtle)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE 3D FLIPPABLE TITANIUM ENGINEER CARD + DIRECT DISPATCH */}
      <section id="contact" className="py-16 pb-28 sm:py-24 sm:pb-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left 5 Cols: 3D Flippable Titanium Engineer Pass */}
            <div className="lg:col-span-5">
              <div
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest"
                style={{ color: "var(--accent)" }}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Interactive 3D Pass · Click Card to Flip
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to ship your{" "}
                <span className="text-spatial-gradient">next big release.</span>
              </h2>

              {/* 3D Flip Container */}
              <div
                className="mt-6 h-64 w-full cursor-pointer"
                style={{ perspective: "1200px" }}
                onClick={() => {
                  playPop();
                  setFlipped((f) => !f);
                }}
              >
                <motion.div
                  animate={{ rotateY: flipped ? 180 : 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 22,
                  }}
                  className="preserve-3d relative h-full w-full"
                >
                  {/* FRONT OF TITANIUM CARD */}
                  <div
                    className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border p-6 text-white shadow-2xl"
                    style={{
                      borderColor: "rgba(255,255,255,0.22)",
                      background:
                        "linear-gradient(135deg, #0f172a 0%, #1e1b4b 52%, #0c4a6e 100%)",
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] tracking-widest">
                        {PROFILE.domain.toUpperCase()}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-sky-300">
                        <RotateCw className="h-3.5 w-3.5" />
                        Flip Card
                      </span>
                    </div>

                    <div>
                      <div className="font-display text-3xl font-bold tracking-tight">
                        {PROFILE.name}
                      </div>
                      <div className="mt-0.5 text-sm text-sky-200">
                        {PROFILE.role} · {PROFILE.tagline}
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[11px] text-slate-300">
                      <span>{PROFILE.location}</span>
                      <span>4+ YRS · 3,700+ COMMITS</span>
                    </div>
                  </div>

                  {/* BACK OF TITANIUM CARD */}
                  <div
                    className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border p-6 text-white shadow-2xl"
                    style={{
                      transform: "rotateY(180deg)",
                      borderColor: "rgba(56,189,248,0.45)",
                      background:
                        "linear-gradient(135deg, #090d16 0%, #0f172a 60%, #1e293b 100%)",
                    }}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] text-sky-300">
                      <span>DIRECT CHANNELS</span>
                      <span className="inline-flex items-center gap-1">
                        <RotateCw className="h-3 w-3" /> Front
                      </span>
                    </div>

                    <div className="space-y-2.5 font-mono text-xs">
                      <div className="flex items-center justify-between rounded-xl bg-white/8 px-3 py-2">
                        <span className="truncate">{PROFILE.email}</span>
                        <button
                          type="button"
                          onClick={(e) => copyText("email", PROFILE.email, e)}
                          className="ml-2 shrink-0 rounded-lg bg-sky-400/20 px-2 py-1 text-[10px] text-sky-300 hover:cursor-pointer"
                        >
                          {copiedKey === "email" ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>

                      <div className="flex items-center justify-between rounded-xl bg-white/8 px-3 py-2">
                        <span>{PROFILE.phone}</span>
                        <button
                          type="button"
                          onClick={(e) => copyText("phone", PROFILE.phone, e)}
                          className="ml-2 shrink-0 rounded-lg bg-sky-400/20 px-2 py-1 text-[10px] text-sky-300 hover:cursor-pointer"
                        >
                          {copiedKey === "phone" ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div
                      className="flex items-center justify-between border-t border-white/15 pt-3 font-mono text-xs"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-200 hover:text-sky-300"
                      >
                        <GitHubIcon className="h-4 w-4" /> GitHub
                      </a>
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-200 hover:text-sky-300"
                      >
                        <LinkedInIcon className="h-4 w-4" /> LinkedIn
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Right 7 Cols: Spatial Message Launcher */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSend}
                className="spatial-window rounded-3xl p-6 sm:p-8"
              >
                <h3 className="font-display text-xl font-bold">
                  Direct Message Launcher
                </h3>
                <p
                  className="mt-1 text-xs"
                  style={{ color: "var(--fg-muted)" }}
                >
                  Opens a pre-addressed message to {PROFILE.email}.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="sp-name"
                      className="block font-mono text-xs"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      Your Name
                    </label>
                    <input
                      id="sp-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="mt-1.5 w-full rounded-2xl border px-4 py-2.5 text-sm outline-none focus:border-sky-400"
                      style={{
                        backgroundColor: "var(--bg-subtle)",
                        borderColor: "var(--border)",
                        color: "var(--fg)",
                      }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sp-email"
                      className="block font-mono text-xs"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      Your Email
                    </label>
                    <input
                      id="sp-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="mt-1.5 w-full rounded-2xl border px-4 py-2.5 text-sm outline-none focus:border-sky-400"
                      style={{
                        backgroundColor: "var(--bg-subtle)",
                        borderColor: "var(--border)",
                        color: "var(--fg)",
                      }}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="sp-msg"
                    className="block font-mono text-xs"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    Role or Project Brief
                  </label>
                  <textarea
                    id="sp-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about what we're building..."
                    className="mt-1.5 w-full resize-none rounded-2xl border px-4 py-2.5 text-sm outline-none focus:border-sky-400"
                    style={{
                      backgroundColor: "var(--bg-subtle)",
                      borderColor: "var(--border)",
                      color: "var(--fg)",
                    }}
                  />
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg transition-transform hover:-translate-y-0.5 hover:cursor-pointer"
                    style={{
                      background:
                        "linear-gradient(115deg, #38bdf8 0%, #a5b4fc 60%, #34d399 100%)",
                    }}
                  >
                    <Send className="h-4 w-4" />
                    Launch Message
                  </button>

                  {sent && (
                    <span
                      className="font-mono text-xs"
                      style={{ color: "var(--emerald)" }}
                    >
                      Email draft opened — talk soon!
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
