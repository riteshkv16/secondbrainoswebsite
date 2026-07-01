"use client";

import { Reveal } from "./Reveal";

export function Founder() {
  return (
    <section className="relative overflow-hidden bg-bone text-bone-ink">
      <div className="grain absolute inset-0" />
      <div className="wrap relative py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-bone-ink/50">
                Why this actually gets done
              </span>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.02em] md:text-[2.75rem]">
                You&apos;re not going to build this yourself. It&apos;s been on
                the roadmap for a year.
              </h2>
              <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-bone-ink/70">
                <p>
                  You could build it — you have Notion-savvy people. But you
                  won&apos;t, because every internal hour is a billable hour lost,
                  and an ops system that isn&apos;t urgent never wins against
                  client work. That&apos;s exactly why it stays broken.
                </p>
                <p>
                  I&apos;m not a vendor pitching a concept. I run an AI agency, I
                  do enterprise dev work, and I&apos;ve built systems like this
                  before. I&apos;m a peer handing you a working system — done for
                  you, owned by you.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-bone-ink/10 bg-white/40 p-7">
                <p className="font-display text-xl font-medium leading-snug">
                  &ldquo;You don&apos;t build anything. You don&apos;t maintain
                  anything. You answer a few questions — I install the rest.&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-bone-ink/10 pt-5">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-bone-ink font-display text-sm font-bold text-bone">
                    R
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Ritesh Verma</p>
                    <p className="text-xs text-bone-ink/55">
                      Founder, RKV Consulting
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  ["100%", "you own it"],
                  ["10 days", "to first win"],
                  ["2/mo", "builds taken"],
                ].map(([n, l]) => (
                  <div
                    key={l}
                    className="rounded-xl border border-bone-ink/10 bg-white/30 px-3 py-4 text-center"
                  >
                    <p className="font-display text-xl font-semibold">{n}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-bone-ink/55">
                      {l}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
