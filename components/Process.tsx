"use client";

import { Reveal } from "./Reveal";

const STEPS = [
  {
    n: "01",
    title: "Extraction",
    time: "Days 1–3",
    body: "A few focused sessions where I pull what's in your head — strategy, decisions, how work really flows. This is your entire involvement.",
  },
  {
    n: "02",
    title: "Build",
    time: "Days 3–10",
    body: "I install the connected system of record inside your existing tools, wire up the AI search layer, and structure your SOPs and playbooks.",
  },
  {
    n: "03",
    title: "First win",
    time: "Day 10",
    body: "One painful process — usually account-manager onboarding — fully systematized, so you see real value before the full build lands.",
  },
  {
    n: "04",
    title: "Adoption",
    time: "Days 10–90",
    body: "Rollout and check-ins so the team actually uses it. If they're not using it after 30 days, I run more sessions — free — until they are.",
  },
];

export function Process() {
  return (
    <section id="process" className="relative py-24 md:py-32">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">How it works</span>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] md:text-5xl">
            Value in 10 days.
            <span className="text-muted"> Not a 3-month slog.</span>
          </h2>
        </Reveal>

        <div className="relative mt-16">
          {/* connective spine */}
          <div className="absolute left-0 top-[22px] hidden h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent lg:block" />

          <div className="grid gap-10 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.1}>
                <div className="relative">
                  <div className="mb-6 flex items-center gap-4">
                    <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/30 bg-ink font-mono text-sm text-gold">
                      {s.n}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      {s.time}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-medium text-text">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
