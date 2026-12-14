import { Award, GraduationCap, MapPin } from "lucide-react";
import { AWARDS, EDUCATION, EXPERIENCES } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b py-16 sm:py-24"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg-subtle)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--accent)" }}
          >
            Career History
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Professional Experience
          </h2>
          <p
            className="mt-2 text-sm sm:text-base"
            style={{ color: "var(--fg-muted)" }}
          >
            4+ years delivering scalable React.js, Next.js, and full-stack
            Node.js products across SaaS, real-time messaging, and enterprise
            platforms.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            {EXPERIENCES.map((exp) => (
              <article
                key={`${exp.company}-${exp.period}`}
                className="pro-card rounded-2xl p-6 sm:p-7"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-bold tracking-tight">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span
                          className="rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                          style={{
                            backgroundColor: "var(--emerald-soft)",
                            borderColor: "var(--emerald-border)",
                            color: "var(--emerald)",
                          }}
                        >
                          Current
                        </span>
                      )}
                    </div>
                    <div
                      className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium"
                      style={{ color: "var(--accent)" }}
                    >
                      <span>{exp.company}</span>
                      <span
                        className="inline-flex items-center gap-1 text-xs font-normal"
                        style={{ color: "var(--fg-soft)" }}
                      >
                        <MapPin className="h-3 w-3" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <span
                    className="shrink-0 rounded-lg border px-2.5 py-1 font-mono text-xs"
                    style={{
                      backgroundColor: "var(--bg-subtle)",
                      borderColor: "var(--border)",
                      color: "var(--fg-muted)",
                    }}
                  >
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {exp.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--accent)" }}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md px-2.5 py-1 text-xs font-medium"
                      style={{
                        backgroundColor: "var(--bg-muted)",
                        color: "var(--fg-muted)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="pro-card rounded-2xl p-6">
              <div
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--accent)" }}
              >
                <GraduationCap className="h-4 w-4" />
                Education
              </div>
              <h3 className="mt-3 font-display text-base font-bold leading-snug">
                {EDUCATION.degree}
              </h3>
              <p
                className="mt-1.5 text-sm"
                style={{ color: "var(--fg-muted)" }}
              >
                {EDUCATION.institution}
              </p>
              <div
                className="mt-3 inline-block rounded-md border px-2.5 py-1 font-mono text-xs"
                style={{
                  backgroundColor: "var(--bg-subtle)",
                  borderColor: "var(--border)",
                  color: "var(--fg-soft)",
                }}
              >
                {EDUCATION.period}
              </div>
            </div>

            <div className="pro-card rounded-2xl p-6">
              <div
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--amber)" }}
              >
                <Award className="h-4 w-4" />
                Recognition &amp; Awards
              </div>

              <div className="mt-4 space-y-3.5">
                {AWARDS.map((award) => (
                  <div
                    key={award.title}
                    className="rounded-xl border p-4"
                    style={{
                      backgroundColor: "var(--bg-subtle)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <div className="font-display text-sm font-bold">
                      {award.title}
                    </div>
                    <div
                      className="mt-0.5 text-xs font-medium"
                      style={{ color: "var(--amber)" }}
                    >
                      {award.context}
                    </div>
                    <p
                      className="mt-2 text-xs leading-relaxed"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      {award.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
