"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { QueryDemo } from "./QueryDemo";
import { BOOKING_URL } from "@/lib/config";

const TOOLS = ["Slack", "Google Drive", "ClickUp", "Notion", "HubSpot", "Looker"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="hero-glow pointer-events-none absolute inset-0 -z-10" />
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]" />

      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              The Agency Brain Install
            </span>
          </span>

          <h1 className="mt-7 font-display text-[2.6rem] font-semibold leading-[1.03] tracking-[-0.02em] sm:text-6xl md:text-[4.25rem]">
            Get the entire business
            <br className="hidden sm:block" /> out of{" "}
            <span className="relative whitespace-nowrap text-gold">
              your head
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden
              >
                <motion.path
                  d="M2 8C60 3 120 3 180 6C230 8 270 7 298 4"
                  stroke="#F2BC4E"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.5, ease: "easeInOut" }}
                />
              </svg>
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
            A done-for-you AI Second Brain OS for marketing agencies. Every SOP,
            client detail, and process — out of your team&apos;s heads and into
            one AI system you can actually search.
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
              <Play className="h-3.5 w-3.5 fill-current" /> See the system
            </a>
          </div>
        </motion.div>

        {/* Signature: the query terminal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-14 max-w-2xl"
        >
          <p className="mb-3 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            Ask it anything your agency should know
          </p>
          <QueryDemo />
        </motion.div>

        {/* Tool logos strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-14 border-t border-white/[0.06] py-8"
        >
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            Connects the tools you already pay for
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {TOOLS.map((t) => (
              <span
                key={t}
                className="font-display text-lg font-medium text-white/35 transition-colors hover:text-white/70"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
