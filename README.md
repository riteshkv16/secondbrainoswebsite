# RKV Consulting — The Agency Brain Install

A one-page landing site for RKV Consulting's done-for-you AI Second Brain OS,
sold to marketing agencies (5–25 people, $500K–$3M revenue).

## Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS 3**
- **Framer Motion** — scroll reveals, the hero query terminal, accordion
- **Lucide** — icons

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the build
```

## Design notes

- **Signature element:** the hero "Ask your Second Brain" query terminal
  (`components/QueryDemo.tsx`) — types a real agency question, "thinks," then
  returns a sourced answer. It executes the core sales strategy: *show, don't
  tell.* Edit the `QUERIES` array to change the examples.
- **Palette:** warm graphite ink (`#0B0C0F`) + a single signal-gold accent
  (`#F2BC4E`). One deliberate light "bone" section (`components/Founder.tsx`)
  breaks the dark flow — dark = "the system," light = "your mind."
- **Type:** Bricolage Grotesque (display) · Inter (body) · JetBrains Mono
  (the "system / query / data" utility face).
- Tokens live in `tailwind.config.ts` and `app/globals.css`.

## Structure

`app/page.tsx` assembles the sections in `components/`:
Nav → Hero → Problem → Founder → SystemStack → Process → Offer → Objections →
FinalCTA → Footer.

## To make it yours

- **CTAs / booking:** the buttons link to `#offer` and `mailto:`. Swap in your
  Calendly/Cal.com link in `Hero.tsx`, `Nav.tsx`, `Offer.tsx`, `FinalCTA.tsx`.
- **Contact email:** replace `hello@rkvconsulting.com`.
- **Copy:** offer numbers, bonuses, and objections are in their respective
  component files.
