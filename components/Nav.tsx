"use client";

import { useEffect, useState } from "react";
import { BOOKING_URL } from "@/lib/config";

const LINKS = [
  { href: "#problem", label: "The problem" },
  { href: "#system", label: "The system" },
  { href: "#process", label: "How it works" },
  { href: "#offer", label: "Offer" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-white/[0.06] bg-ink/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-gold/40 bg-gold/10 font-display text-sm font-bold text-gold">
            R
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight">
            RKV<span className="text-muted"> Consulting</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted transition-colors hover:text-text"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold px-5 py-2 text-sm"
        >
          Book a call
        </a>
      </nav>
    </header>
  );
}
