"use client";

import { Reveal } from "./Reveal";
import {
  BrainCircuit,
  Database,
  Search,
  GraduationCap,
  ShieldCheck,
  BookOpen,
  Workflow,
  Rocket,
} from "lucide-react";

const MODULES = [
  {
    icon: BrainCircuit,
    name: "Founder Brain Extraction",
    body: "Structured sessions pull the strategy, decisions, and how-we-do-it out of your head and into the system.",
    span: "lg:col-span-3",
  },
  {
    icon: Database,
    name: "Single Source of Truth",
    body: "One connected, AI-searchable system of record across the tools your team already uses.",
    span: "lg:col-span-3",
  },
  {
    icon: Search,
    name: "AI Search Layer",
    body: "Ask a plain-English question, get your agency's own answer back instantly — with sources.",
    span: "lg:col-span-2",
  },
  {
    icon: GraduationCap,
    name: "Onboarding Engine",
    body: "Role-based paths so a new hire ramps in days, not months.",
    span: "lg:col-span-2",
  },
  {
    icon: ShieldCheck,
    name: "Knowledge Continuity",
    body: "Client context captured so nothing walks out when someone quits.",
    span: "lg:col-span-2",
  },
  {
    icon: BookOpen,
    name: "Playbook & SOP Library",
    body: "Your repeatable deliverables and processes, templatized and searchable.",
    span: "lg:col-span-2",
  },
  {
    icon: Workflow,
    name: "Process Map",
    body: "A single visual of how work flows, so you can finally see where hours and money leak.",
    span: "lg:col-span-2",
  },
  {
    icon: Rocket,
    name: "Adoption Setup",
    body: "Built inside the tools your team already opens, with a rollout so it actually gets used.",
    span: "lg:col-span-2",
  },
];

export function SystemStack() {
  return (
    <section id="system" className="relative py-24 md:py-32">
      <div className="wrap">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">What gets installed</span>
              <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] md:text-5xl">
                One operating system.
                <br />
                <span className="text-muted">Eight moving parts.</span>
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-relaxed text-muted">
              Not another tool to ignore. A done-for-you system of record, built
              around your real processes — inside the stack you already run.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-6">
          {MODULES.map((m, i) => (
            <Reveal key={m.name} delay={(i % 3) * 0.06} className={m.span}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-raised/50 p-6 transition-all duration-300 hover:border-gold/30 hover:bg-ink-raised">
                <div className="grid-bg pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [mask-image:radial-gradient(60%_60%_at_80%_0%,black,transparent)]" />
                <div className="relative">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-gold transition-colors group-hover:border-gold/30">
                    <m.icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                </div>
                <h3 className="relative mt-5 font-display text-lg font-medium text-text">
                  {m.name}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted">
                  {m.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
