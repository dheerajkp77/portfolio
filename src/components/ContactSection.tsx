"use client";

import { useState } from "react";
import { Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[dheeraj.digismartz.in] Inquiry from ${name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Hi Dheeraj,\n\n${message.trim()}\n\nBest,\n${name.trim()}\n${email.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24"
      style={{ backgroundColor: "var(--bg-subtle)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--accent)" }}
            >
              Get In Touch
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Let&apos;s work together.
            </h2>
            <p
              className="mt-3 text-sm leading-relaxed sm:text-base"
              style={{ color: "var(--fg-muted)" }}
            >
              Open to Senior React.js, Next.js, and Full-Stack Node.js roles as
              well as high-impact consulting projects. Reach out directly via
              email, phone, or LinkedIn.
            </p>

            <div className="mt-7 space-y-3">
              <div className="pro-card flex items-center justify-between gap-3 rounded-xl p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--accent)" }}
                  />
                  <div className="min-w-0">
                    <div
                      className="text-[11px] font-medium"
                      style={{ color: "var(--fg-soft)" }}
                    >
                      Email
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-sm font-semibold hover:underline"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue("email", PROFILE.email)}
                  className="shrink-0 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors hover:cursor-pointer"
                  style={{
                    backgroundColor: "var(--bg-subtle)",
                    borderColor: "var(--border)",
                    color:
                      copiedField === "email"
                        ? "var(--emerald)"
                        : "var(--fg-muted)",
                  }}
                >
                  {copiedField === "email" ? (
                    <span className="inline-flex items-center gap-1">
                      <Check className="h-3.5 w-3.5" /> Copied
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <Copy className="h-3.5 w-3.5" /> Copy
                    </span>
                  )}
                </button>
              </div>

              <div className="pro-card flex items-center justify-between gap-3 rounded-xl p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Phone
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--accent)" }}
                  />
                  <div>
                    <div
                      className="text-[11px] font-medium"
                      style={{ color: "var(--fg-soft)" }}
                    >
                      Phone
                    </div>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                      className="text-sm font-semibold hover:underline"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue("phone", PROFILE.phone)}
                  className="shrink-0 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors hover:cursor-pointer"
                  style={{
                    backgroundColor: "var(--bg-subtle)",
                    borderColor: "var(--border)",
                    color:
                      copiedField === "phone"
                        ? "var(--emerald)"
                        : "var(--fg-muted)",
                  }}
                >
                  {copiedField === "phone" ? (
                    <span className="inline-flex items-center gap-1">
                      <Check className="h-3.5 w-3.5" /> Copied
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <Copy className="h-3.5 w-3.5" /> Copy
                    </span>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="pro-card-hover flex items-center gap-2.5 rounded-xl p-3.5 text-sm font-semibold"
                >
                  <GitHubIcon
                    className="h-4 w-4"
                    style={{ color: "var(--accent)" }}
                  />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="pro-card-hover flex items-center gap-2.5 rounded-xl p-3.5 text-sm font-semibold"
                >
                  <LinkedInIcon
                    className="h-4 w-4"
                    style={{ color: "var(--accent)" }}
                  />
                  LinkedIn
                </a>
              </div>

              <div
                className="flex items-center gap-2 pt-2 text-xs"
                style={{ color: "var(--fg-soft)" }}
              >
                <MapPin className="h-3.5 w-3.5" />
                Based in {PROFILE.location} · Available for Remote &amp; Hybrid
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="pro-card rounded-2xl p-6 sm:p-8"
            >
              <h3 className="font-display text-xl font-bold tracking-tight">
                Send a Message
              </h3>
              <p className="mt-1 text-xs" style={{ color: "var(--fg-muted)" }}>
                Prepares a direct email to {PROFILE.email}.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold"
                    style={{ color: "var(--fg)" }}
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-blue-600"
                    style={{
                      backgroundColor: "var(--bg-subtle)",
                      borderColor: "var(--border)",
                      color: "var(--fg)",
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold"
                    style={{ color: "var(--fg)" }}
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-blue-600"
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
                  htmlFor="contact-message"
                  className="block text-xs font-semibold"
                  style={{ color: "var(--fg)" }}
                >
                  Project or Role Details
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the team, role, or project..."
                  className="mt-1.5 w-full resize-none rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-blue-600"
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
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-92 hover:cursor-pointer"
                  style={{ backgroundColor: "var(--accent)" }}
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>

                {status === "sent" && (
                  <span
                    className="text-xs font-medium"
                    style={{ color: "var(--emerald)" }}
                  >
                    Email draft opened in your mail client.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
