export function Footer() {
  return (
    <footer className="border-t border-white/[0.07]">
      <div className="wrap flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-gold/40 bg-gold/10 font-display text-sm font-bold text-gold">
            R
          </span>
          <span className="font-display text-sm font-semibold">
            RKV Consulting
          </span>
        </div>

        <p className="max-w-md text-center text-xs leading-relaxed text-muted sm:text-left">
          The Agency Brain Install — a done-for-you AI Second Brain OS for
          marketing agencies.
        </p>

        <div className="flex items-center gap-5 font-mono text-xs text-muted">
          <a href="mailto:hello@rkvconsulting.com" className="hover:text-text">
            Email
          </a>
          <a href="#top" className="hover:text-text">
            Back to top
          </a>
        </div>
      </div>
      <div className="wrap pb-8">
        <p className="text-center font-mono text-[10px] text-muted/60">
          © {new Date().getFullYear()} RKV Consulting. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
