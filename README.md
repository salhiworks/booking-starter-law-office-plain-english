# Law Office Booking Website: "Plain English" Starter

A finished booking website for a small law office that meets people in person, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Okafor Lindqvist Law**, a fictional law office in downtown Seattle, Washington (America/Los_Angeles, USD, en-US).

A document that explains itself. The page speaks legal English in black and says the same thing in plain English in a blue margin, starting with one enormous sentence and its translation. After that come four letters people might write, a schedule of fixed fees, the first meeting clause by clause, what to bring, and small print set large enough to read.

- **First screen**: one legal sentence, very large, with three underlined phrases. Each rule runs into the blue margin, where the meaning stands on the same line. Point at a phrase and the rest of the sentence steps back.
- **The letters**: four first lines people really might write, each with a note in the margin and the meeting that answers it.
- **Schedule A**: every meeting with its length and fee, numbered like clauses, with the reason to come in the margin. Lengths and fees come from your dashboard.
- **The first meeting**: five clauses in small legal English and five answers in huge plain English.
- **The table**: one wide photograph with three notes set on it, and a list of what to bring as Exhibits A to E.
- **The signature block**: a booking section with blanks for the meeting, the fee and the real next free day and hour.
- **The small print**: readable, short, and clear that a booking does not create a lawyer-client relationship.
- **Online booking**: One booking is one meeting with the office, for one person or for people coming together. A day and time, contact details, an optional note and an emailed 6-digit code; requests wait for the owner to confirm them.
- **The owner dashboard** at `/admin/`: consultations, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Cool paper, black ink and one carbon blue that always means the margin. Source Serif 4 upright for the document and italic for the plain English, with Source Sans 3 for labels and forms. Five quiet photographs of paper, a table and a lit door, with no gavels, scales or handshakes.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** The page claims no licence, no specialism, no awards, no results, no reviews and no years of practice, and it gives no legal advice. Lawyers usually have to show who is licensed and where, and advertising rules differ by state and country: add what your bar or regulator asks for, and have the whole page read by the lawyer responsible for it.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (USD, en-US here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| First Consultation | 30 min | 15 min | $90 |
| Contract Read-Through | 60 min | 15 min | $280 |
| Lease Review | 60 min | 15 min | $280 |
| Wills & Estates Meeting | 60 min | 15 min | $240 |
| Business Set-up Meeting | 60 min | 15 min | $260 |
| Short Follow-up Call | 20 min | 10 min | $60 |

Hours: Monday 09:00–17:30 · Tuesday 09:00–17:30 · Wednesday 09:00–17:30 · Thursday 09:00–17:30 · Friday 09:00–15:00 · Saturday 10:00–13:00. Times every 30 minutes, 24 hours' notice, up to 60 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5425
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
