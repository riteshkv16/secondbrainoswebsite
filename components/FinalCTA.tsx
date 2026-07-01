"use client";

import { Reveal } from "./Reveal";
import { ArrowRight } from "lucide-react";
import { BOOKING_URL } from "@/lib/config";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(60%_60%_at_50%_50%,black,transparent)]" />
      <div className="hero-glow pointer-events-none absolute inset-0 -z-10" />
      <div className="wrap">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl md:text-[3.75rem]">
              When your best account manager quits, how much walks out the door?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
              Let&apos;s make the answer &ldquo;nothing.&rdquo; Book a call and
              I&apos;ll show you the system running on your own data — then you
              decide.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold w-full sm:w-auto"
              >
                Book a call <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#system" className="btn-ghost w-full sm:w-auto">
                See what gets installed
              </a>
            </div>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              Founding rate · only 2 builds per month
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
