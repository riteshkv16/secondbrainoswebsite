"use client";

import { Reveal } from "./Reveal";
import { Check, ArrowRight, Gift, ShieldCheck } from "lucide-react";
import { BOOKING_URL } from "@/lib/config";

const INCLUDED = [
  "8-part Second Brain OS, fully installed",
  "Founder Brain Extraction sessions",
  "AI search layer across your tools",
  "Onboarding Engine + SOP library",
  "Knowledge Continuity + Process Map",
];

const BONUSES = [
  "“First Win in 10 Days” Sprint",
  "AI Prompt Pack for your agency",
  "90-Day Adoption Check-ins",
  "Client Handoff Templates",
  "Owner’s Escape Checklist",
];

export function Offer() {
  return (
    <section id="offer" className="relative overflow-hidden py-24 md:py-32">
      <div className="hero-glow pointer-events-none absolute inset-x-0 bottom-0 top-auto h-2/3 -z-10 rotate-180" />
      <div className="wrap">
        <Reveal>
          <div className="text-center">
            <span className="eyebrow">The offer</span>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] md:text-5xl">
              Custom-built.
              <br />
              <span className="text-gold">Priced to your agency.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-[17px] leading-relaxed text-muted">
              Every agency&apos;s chaos is different, so every build is scoped to
              yours. We agree a fixed price up front — then you start with a
              deposit and only pay the balance once you&apos;ve seen it working on
              a real process.
            </p>
          </div>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-5xl gap-4 lg:grid-cols-5">
          {/* Main offer card */}
          <Reveal className="lg:col-span-3">
            <div className="glow relative flex h-full flex-col rounded-3xl border border-gold/25 bg-ink-raised p-8 md:p-10">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-gold/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                  The Agency Brain Install
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  2 builds / month
                </span>
              </div>

              <div className="mt-7">
                <span className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
                  Custom pricing
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Fixed scope, agreed up front · one-time build fee + optional
                monthly maintenance · you own the system outright.
              </p>

              <ul className="mt-8 space-y-3">
                {INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px]">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/15">
                      <Check className="h-3 w-3 text-gold" strokeWidth={3} />
                    </span>
                    <span className="text-text/90">{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold mt-9 w-full"
              >
                Book your call <ArrowRight className="h-4 w-4" />
              </a>
              <p className="mt-4 text-center font-mono text-[11px] text-muted">
                Deposit to start · balance due after your first win
              </p>
            </div>
          </Reveal>

          {/* Side: bonuses + guarantee */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <Reveal delay={0.08}>
              <div className="rounded-3xl border border-white/[0.07] bg-ink-raised/50 p-7">
                <div className="flex items-center gap-2 text-gold">
                  <Gift className="h-4 w-4" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em]">
                    Bonuses included
                  </span>
                </div>
                <ul className="mt-5 space-y-3">
                  {BONUSES.map((name) => (
                    <li
                      key={name}
                      className="flex items-start gap-3 border-b border-white/[0.05] pb-3 text-sm last:border-0 last:pb-0"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"
                        strokeWidth={3}
                      />
                      <span className="text-text/85">{name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="rounded-3xl border border-white/[0.07] bg-ink-raised/50 p-7">
                <div className="flex items-center gap-2 text-gold">
                  <ShieldCheck className="h-4 w-4" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em]">
                    The Adoption Guarantee
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-text/80">
                  If your team isn&apos;t actively using the OS 30 days after
                  launch, I run additional adoption sessions — free — until they
                  are. You don&apos;t just get a system built; you get one your
                  people actually use.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
