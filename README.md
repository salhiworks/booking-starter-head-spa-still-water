# Japanese Head Spa Booking Website: "Still Water" Starter

A finished booking website for a small Japanese head spa where one guest at a time lies at one basin, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Mizunoma Head Spa**, a fictional Japanese head spa in Los Angeles (America/Los_Angeles, USD, en-US).

A website that is dark because your eyes are closed. The first screen looks straight down into a stone basin: a hand combs long wet hair, a thread of water falls, and the rings are alive. The headline runs down the calm side of the water. The same thread then falls through the page from photograph to photograph and lands in the empty basin beside the last Book link.

- **First screen**: a photograph of a stone basin from above whose water moves. Rings leave the falling thread, bend the picture and catch the light, and the pointer leaves rings of its own. The headline is set down the page.
- **The hour**: one visit in five moments, each with its minute and its photograph, joined by falling water.
- **The name**: what Mizunoma means, with one very large 間, the character for a room and for a pause.
- **Menu**: cypress boards side by side, each one wet as far as its minutes go. On a phone the boards lie down.
- **Your scalp**: one parting down the middle of the screen, what is done on the left of it and what is not claimed on the right.
- **Online booking**: One booking is one ritual for one guest at one basin. The Quiet Pair is one booking for two people, one after the other. A day and time, contact details, an optional note and an emailed 6-digit code; the time is confirmed as soon as the code is entered.
- **The owner dashboard** at `/admin/`: visits, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Soot and wet green-black, one warm cypress tone, and two pale mist sections where you open your eyes. Shippori Mincho for headings, minutes and prices, Zen Kaku Gothic New for the rest. Low light from one side, and water and wet hair seen from very close.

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

**Nothing is invented.** The page claims nothing about hair growth, scalp conditions or health, and shows no licences, awards or years of trading. If your state or country asks a head spa to display a licence, add it in your own words.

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
| The Short Water | 45 min | 15 min | $95 |
| The Still Hour | 60 min | 15 min | $135 |
| The Long Evening | 90 min | 30 min | $195 |
| Scalp Check & Cleanse | 45 min | 15 min | $90 |
| Dry Hands & Head Massage | 30 min | 15 min | $65 |
| The Quiet Pair | 120 min | 30 min | $260 |

Hours: Tuesday 11:00–20:00 · Wednesday 11:00–20:00 · Thursday 11:00–20:00 · Friday 11:00–20:00 · Saturday 10:00–20:00 · Sunday 10:00–18:00. Times every 30 minutes, 3 hours' notice, up to 60 days ahead.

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
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5416
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
