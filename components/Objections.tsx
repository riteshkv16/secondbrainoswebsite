"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";

const QA = [
  {
    q: "We already use AI.",
    a: "For production — copy, creative, research. This is AI for operations and knowledge: a connected system of record your whole team can search. Different problem, different tool.",
  },
  {
    q: "We could build this ourselves.",
    a: "You could. But you won't — it's been on the roadmap for a year, and every hour your team spends building it is a billable hour lost. You're paying for it to actually get done, fast, without touching it.",
  },
  {
    q: "We already have Notion and nobody uses half of it.",
    a: "That's the point. This is done-for-you adoption built around your real processes, inside the tools you already run — with a rollout and a guarantee that it gets used. Not another graveyard.",
  },
  {
    q: "How is this different from organizing our Drive or using ChatGPT?",
    a: "Scattered files aren't a system of record. This connects your knowledge and makes it answerable — ask a real question, get your agency's own answer back, with sources. I'll show you live on your data.",
  },
  {
    q: "Is our client data safe?",
    a: "You own the workspace outright, it lives in tools you already control, and access is scoped and documented. I show you exactly where everything lives.",
  },
  {
    q: "What if you disappear?",
    a: "You own the system — no hostage dependency. The monthly retainer is optional maintenance, not a lock-in. Cancel it and the OS is still entirely yours.",
  },
];

export function Objections() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-24 md:py-32">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="eyebrow">Straight answers</span>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] md:text-5xl">
                The objections you&apos;re already thinking.
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-muted">
                You get pitched constantly and you&apos;ve been burned by tools
                that became graveyards. Fair. Here&apos;s the honest version.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {QA.map((item, i) => {
                const isOpen = open === i;
                return (
                  <Reveal key={item.q} delay={i * 0.04}>
                    <div>
                      <button
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-6 py-5 text-left"
                      >
                        <span className="font-display text-lg font-medium text-text">
                          &ldquo;{item.q}&rdquo;
                        </span>
                        <span
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 text-gold transition-transform duration-300 ${
                            isOpen ? "rotate-45 bg-gold/10" : ""
                          }`}
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-muted">
                              {item.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
