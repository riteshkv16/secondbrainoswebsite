"use client";

import { Reveal } from "./Reveal";
import { Brain, DoorOpen, FolderTree, Clock, Timer } from "lucide-react";

const PAINS = [
  {
    icon: Brain,
    quote: "Everything runs through me.",
    body: "You're the bottleneck on strategy, client calls, and quality control. You can't step away for a day without the phone blowing up.",
  },
  {
    icon: DoorOpen,
    quote: "When someone quits, we scramble.",
    body: "An account manager leaves and their client context, campaign history, and how-we-do-it walks out the door with them. Sometimes the client follows.",
  },
  {
    icon: Timer,
    quote: "Onboarding takes months.",
    body: "A new hire needs 2–3 months to get productive because there's no documented process — they learn by shadowing and asking around.",
  },
  {
    icon: FolderTree,
    quote: "Our stuff is scattered across 8 tools.",
    body: "Client info in the CRM, assets in Drive, decisions in Slack, tasks in ClickUp. Nothing is the source of truth. 'Just ask Sarah, she knows.'",
  },
  {
    icon: Clock,
    quote: "I can't see where hours leak.",
    body: "You sense some clients are unprofitable and hours vanish somewhere — but with no single view of how work flows, you can't point to it.",
  },
];

export function Problem() {
  return (
    <section id="problem" className="relative py-24 md:py-32">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">The real problem</span>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] md:text-5xl">
            Your agency runs on memory.
            <span className="text-muted"> That&apos;s the risk.</span>
          </h2>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted">
            The problem was never a lack of tools — it&apos;s that nothing is the
            source of truth, and the knowledge that runs your agency lives in a
            handful of people&apos;s heads.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PAINS.map((p, i) => (
            <Reveal key={p.quote} delay={i * 0.06}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-raised/50 p-6 transition-colors hover:border-white/15">
                <p.icon className="h-5 w-5 text-gold" strokeWidth={1.6} />
                <h3 className="mt-5 font-display text-xl font-medium leading-snug text-text">
                  &ldquo;{p.quote}&rdquo;
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {p.body}
                </p>
              </article>
            </Reveal>
          ))}

          <Reveal delay={0.3}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-gold/20 bg-gold/[0.04] p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                The cost
              </p>
              <p className="mt-4 font-display text-[2.6rem] font-semibold leading-none text-text">
                2–3<span className="text-lg text-muted"> months</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                to ramp every new hire — while dropped details put retainers at
                risk and every internal hour is one you can&apos;t bill.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
