# anchorsoft.tech

Website for AnchorSoft Systems. Next.js (App Router, static export), Tailwind CSS v4,
shadcn/ui-style components (Radix), Motion, Lenis, Lucide and GSAP.

## Run

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # static site in out/

## Where things live

- `src/lib/site.ts`: contact details, social links, our overlap hours. Every `[BRACKETED]` value is a placeholder.
- `src/lib/products.ts`: all case study content for Relay, LedgerLens and MarketFlow.
- `src/app/`: pages (home, `work/[slug]`, services, about, contact).
- `src/components/`: shared pieces. `.cut` / `.tab` in `globals.css` is the notched card.

## Motion budget

- Motion: short reveals (under 300ms), menu and form states.
- GSAP, two moments only: the hero lead being qualified (`hero-board.tsx`) and the
  "How it is built" flow lighting up on scroll (`arch-flow.tsx`).
- Lenis smooth scroll. Everything is off under prefers-reduced-motion.

## Before launch

- Replace placeholders: contact email, phone, working hours, budget ranges, prices, timelines, origin story, social links.
- Connect the contact form (`src/components/contact-form.tsx`, `submit`).
- Swap the "Screenshot" slots and "pending" test labels once each demo passes its gate.
