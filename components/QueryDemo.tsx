"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Search, CornerDownLeft, Sparkles } from "lucide-react";

type Source = { tool: string; label: string };
type Query = {
  q: string;
  answer: string;
  sources: Source[];
};

const QUERIES: Query[] = [
  {
    q: "Where did we land on Acme's Q3 paid-social strategy?",
    answer:
      "Acme moved budget 60/40 Meta→TikTok after the June creative test. Target CPA is $42, capped at $18k/mo. Sarah owns the account; last review was 3 weeks ago.",
    sources: [
      { tool: "Slack", label: "#acme-account" },
      { tool: "Drive", label: "Acme_Q3_Plan.pdf" },
      { tool: "ClickUp", label: "Acme · Strategy" },
    ],
  },
  {
    q: "What's our onboarding process for a new account manager?",
    answer:
      "Day 1–2: tools + access. Day 3–5: shadow two client calls. Week 2: own a reporting cycle end-to-end. Full ramp checklist and Loom walkthroughs are in the Onboarding Engine.",
    sources: [
      { tool: "Notion", label: "AM Onboarding Path" },
      { tool: "Loom", label: "Reporting SOP" },
    ],
  },
  {
    q: "How do we run a monthly client reporting call?",
    answer:
      "Pull the Looker dashboard, drop the 3-metric summary into the recap template, flag anything off-target, and send the loom the day before. The full playbook is templatized and searchable.",
    sources: [
      { tool: "Looker", label: "Reporting Dashboard" },
      { tool: "Docs", label: "Reporting Playbook" },
    ],
  },
];

const toolColor: Record<string, string> = {
  Slack: "#E01E5A",
  Drive: "#F2BC4E",
  ClickUp: "#7B68EE",
  Notion: "#ECEDF1",
  Loom: "#625DF5",
  Looker: "#4285F4",
  Docs: "#4285F4",
};

export function QueryDemo() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [phase, setPhase] = useState<"typing" | "thinking" | "answer">(
    reduce ? "answer" : "typing"
  );
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const current = QUERIES[index];

  useEffect(() => {
    if (reduce) {
      setTyped(current.q);
      setPhase("answer");
      return;
    }
    // reset for the active query
    setTyped("");
    setPhase("typing");
    const clear = () => timers.current.forEach(clearTimeout);
    clear();

    let i = 0;
    const typeNext = () => {
      i += 1;
      setTyped(current.q.slice(0, i));
      if (i < current.q.length) {
        timers.current.push(setTimeout(typeNext, 34));
      } else {
        timers.current.push(
          setTimeout(() => setPhase("thinking"), 420)
        );
        timers.current.push(
          setTimeout(() => setPhase("answer"), 1400)
        );
        timers.current.push(
          setTimeout(() => setIndex((n) => (n + 1) % QUERIES.length), 5200)
        );
      }
    };
    timers.current.push(setTimeout(typeNext, 500));

    return clear;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, reduce]);

  return (
    <div className="glow relative overflow-hidden rounded-2xl border border-white/10 bg-ink-raised/90 backdrop-blur">
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-5 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-[11px] tracking-wide text-muted">
          agency-brain · source of truth
        </span>
        <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
          live
        </span>
      </div>

      {/* Query bar */}
      <div className="flex items-center gap-3 px-5 py-4">
        <Search className="h-4 w-4 shrink-0 text-muted" />
        <div className="min-h-[1.5rem] flex-1 font-mono text-sm text-text">
          {typed}
          {phase === "typing" && !reduce && (
            <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-blink bg-gold align-middle" />
          )}
        </div>
        <kbd className="hidden items-center gap-1 rounded-md border border-white/10 px-2 py-1 font-mono text-[10px] text-muted sm:inline-flex">
          <CornerDownLeft className="h-3 w-3" /> ask
        </kbd>
      </div>

      {/* Answer area */}
      <div className="min-h-[184px] border-t border-white/[0.06] px-5 py-5">
        <AnimatePresence mode="wait">
          {phase === "thinking" && (
            <motion.div
              key="thinking"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 font-mono text-xs text-muted"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              searching across your tools
              <span className="inline-flex gap-1">
                <span className="h-1 w-1 animate-bounce rounded-full bg-gold [animation-delay:-0.2s]" />
                <span className="h-1 w-1 animate-bounce rounded-full bg-gold [animation-delay:-0.1s]" />
                <span className="h-1 w-1 animate-bounce rounded-full bg-gold" />
              </span>
            </motion.div>
          )}

          {phase === "answer" && (
            <motion.div
              key={`answer-${index}`}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
            >
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-gold/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                <Sparkles className="h-3 w-3" /> answer
              </div>
              <p className="text-[15px] leading-relaxed text-text/90">
                {current.answer}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  sourced from
                </span>
                {current.sources.map((s) => (
                  <span
                    key={s.tool + s.label}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-text/80"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: toolColor[s.tool] ?? "#F2BC4E" }}
                    />
                    {s.tool}
                    <span className="text-muted">/ {s.label}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Query pager */}
      <div className="flex items-center gap-2 border-t border-white/[0.06] px-5 py-3">
        {QUERIES.map((_, i) => (
          <button
            key={i}
            aria-label={`Show example question ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === index ? "w-7 bg-gold" : "w-3 bg-white/15 hover:bg-white/30"
            }`}
          />
        ))}
        <span className="ml-auto font-mono text-[10px] text-muted">
          real questions · real answers
        </span>
      </div>
    </div>
  );
}
