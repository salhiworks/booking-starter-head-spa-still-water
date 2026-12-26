# Japanese Head Spa "Still Water" Starter: project rules

A one-page booking website, shipped as **Mizunoma Head Spa**, a fictional Japanese head spa in Los Angeles (America/Los_Angeles, USD, en-US), for the owner to make their own. Its identity lives in `src/site.config.ts`; `CUSTOMIZE.md` is the prompt that personalizes it. Built around **@profitstudio/booking-engine** **2.0.1** (pinned; lock in `booking-engine.lock.json`). The engine owns booking; this project owns the public design.

Read before changing anything:
- `BOOKING_ENGINE.md`: the engine's rules (engine-owned; `npx booking-engine sync` replaces it).
- `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md`: the full contract. It wins on technical points.
- `DESIGN.md`: the visual system. `PHOTOS.md`: where the pictures come from and their terms.

## The Live Demo layer: leave it alone

- `src/demo/` is the public Live Demo's in-browser engine and sample data. Only
  `npm run dev:demo` / `npm run build:demo` use it (`vite --mode demo` defines
  `__BOOKING_DEMO__`); in every other build it is compiled out. Never read, edit
  or "fix" it while customizing the website.
- Keep the `__BOOKING_DEMO__ ? … : …` branches as they are: the demo wording
  (no email is sent) must stay true in the demo, and the real wording in production.
- `src/demo/engine/` is vendored from the Niche Pack workspace: edit it there.
- `src/admin-main.tsx` passes `emailDelivery={__BOOKING_DEMO__ ? 'none' : undefined}`:
  only the demo's dashboard says no email is sent. Never set it on a real site.

## Engine boundaries (from BOOKING_ENGINE.md)

- All booking data goes through the ONE instance in `src/lib/engine.ts`. Never import
  `@supabase/supabase-js` for booking data, call `booking_*` RPCs or write SQL for booking tables.
- Never edit `supabase/migrations/*_booking_engine_*.sql`, `supabase/functions/booking-mailer/`,
  `booking-engine.lock.json` or `node_modules`.
- Only the publishable key may reach the website (`VITE_SUPABASE_URL` + `VITE_SUPABASE_PUBLISHABLE_KEY`,
  both or neither). Never a secret/`service_role` key, never an email provider key, in any file or `VITE_` variable.
- Show only the slots `getAvailability()` returns; send `slot.startsAt` back unchanged; show dates and
  times in `business.timezone`. Never compute availability in the browser: the calendar only reshapes
  engine data with the engine's helpers (`monthGrid`, `groupSlotsByPartOfDay`, `isFewLeft`, `nextAvailableDay`…).
- Label slot times with the server's business-local `slot.time` / `confirmation.time` via `formatClockTime`.
- Book in two steps: `requestBooking()` → code step → `verifyBooking()`. "Send a new code" =
  `resendVerificationCode()`; "Choose another time" = await `cancelBookingRequest()`, then reload availability.
- Handle `ok: false` on every call. Show success only after `verifyBooking()` returned `ok: true`
  (pending → "Request received: we'll check the calendar and confirm the time shortly.",
  confirmed → "… is booked."). Preview answers `PREVIEW_MODE`: say so honestly, never a success screen.
- Read the engine's answer strictly (`src/lib/bookingStatus.ts`): say "booked" only when `status === 'confirmed'`
  and "request received" only when it is `'pending'`: never treat "not pending" as booked. `BOOKING_INACTIVE`
  (the code was accepted earlier, but the request was declined, cancelled or not confirmed in time) is never a
  success: show "This request is no longer active. Please choose a new time or contact the business." with the
  reference, go back to the times, and forget the remembered code so no recovery path verifies it again.
- `business.policies.onlineBookingEnabled === false` (or `BOOKING_DISABLED`) → contact details instead of the flow.
- The engine sends every booking email. Never add an email service to the website.
- Prices are formatted by the engine in `business.currency` / `business.locale` (through `src/lib/services.ts`).
  Never hard-code a currency symbol or a locale. A newly connected database starts at USD / en-US.
- Keep the packaged dashboard on `/admin/` (`admin/index.html` → `src/admin-main.tsx`). Never fork or restyle it:
  `src/admin-theme.css` sets only `--pbe-accent` / `--pbe-accent-text` per mode.

## What a booking is here, and what the engine does not do

**One booking is one ritual for one guest at one basin. The Quiet Pair is one booking for two people, one after the other.** It is confirmed as soon as the emailed code is entered (`autoConfirm: true` in the preset); the owner may switch to requests in the dashboard, and every sentence on the page follows the setting.

- The page claims nothing about hair growth, scalp conditions or health, and shows no licences, awards or years of trading. If your state or country asks a head spa to display a licence, add it in your own words.
- It says a sore or broken scalp should heal and see a doctor first. Have that text checked for your area and your insurance.
- The minutes in The hour are the example's own. Put yours in the Website tab before you publish.
- The page says the oil is not for sale. If you sell products, change that text.
- The form asks for a name, an email and an optional phone number and note. It asks people to leave out health and card details.
- Prices are paid at the spa. The page never suggests paying online.

Never fake a feature the engine does not have. A new booking feature needs a new engine version, never custom database code or browser-side logic:

- two basins at the same time, or a choice of who washes
- two guests side by side: The Quiet Pair is one after the other
- add-ons, packages, memberships or gift cards
- paying or leaving a deposit online
- health or consent forms
- rituals that can only be booked at certain hours: every ritual is offered at every free time, so The Long Evening is described by its pace, not by the clock
- online payments, deposits, invoices or gift cards
- client accounts, uploads, text messages or automatic reminders beyond the engine's own emails
- recurring bookings and packages

**Personal details.** The form asks for a name, an email, a phone number (optional) and an optional note. Never add a field for sensitive details, card numbers or uploads.

## Where things live

| What | Where |
|---|---|
| Engine instance | `src/lib/engine.ts` |
| Sample services, hours, policies (also the dashboard's starter set) | `src/lib/preset.ts` |
| What the owner can edit | `src/content/site.ts` (sections: Brand, First screen, The hour, The name, Menu, Your scalp, Before you come, Booking, Visit, Footer, Search engines) |
| The booking window's words, service groups and shape | `src/content/words.ts` |
| Content store, brand colour → CSS variables, its readable tones | `src/lib/content.ts`, `src/lib/accent.ts`, `src/content/palette.ts` |
| Prices, lengths, "Good for:", grouping by name | `src/lib/services.ts` |
| Design tokens (page and booking window) | `src/styles/tokens.css` |
| Page styles / booking styles | `src/styles/base.css`, `site.css` / `booking.css` (it owns `.sheet .rail .parts .part .pick .time .summary .step-title .button .link-button .icon-button .field .notice .done`; the page uses other names) |
| Header: the name, the section links, Book, and the phone menu | `src/components/Header.tsx` |
| First screen: the basin from above with live water (`Water.tsx`, `src/lib/water.ts`), the headline down the page, Book | `src/components/Hero.tsx` (`#top`) |
| The hour: five moments with photographs, joined by the thread (`Thread.tsx`, `src/lib/thread.ts`) | `src/components/Hour.tsx` (`#hour`) |
| What the name means, with the large 間 | `src/components/Name.tsx` (`#name`) |
| Menu: cypress boards, wet as far as the minutes go | `src/components/Services.tsx` (`#services`) |
| The parting, what is done and what is not claimed, then the shelf | `src/components/Scalp.tsx` (`#scalp`) |
| The room, and the answers as one paragraph with pauses | `src/components/Before.tsx` (`#before`) |
| The empty basin with live water, the next free time, and Book | `src/components/Book.tsx` (`#book`) |
| The blue curtain, the address and the week | `src/components/Visit.tsx` (`#visit`) |
| One quiet line, the links again, owner login | `src/components/Footer.tsx` |
| Booking window (a modal `<dialog>` at `#book`; Back, Esc and ✕ close it) | `src/App.tsx`, `src/components/booking/` |
| Pictures and their variants | `public/photos/`, `src/content/photoVariants.ts` |
| Content baked into `index.html` at build | `vite.config.ts` |

## Rules for future changes

- **The business name goes in whole.** Never shorten it, cut it with an ellipsis or make it tiny to fit: up to 40 characters have their own setting. `src/lib/nameFit.ts` marks a longer name on `<html data-name="medium|long">`, and the end of `src/styles/site.css` sets it, header and footer. If you change the header, look at it with a long name at 320, 390, 768 and 1280 px.
- **Content fields:** render values as text (never `dangerouslySetInnerHTML`), images from the resolved `src`/`alt`. Never rename or reuse a field id on a live site: add a new id. `src/content/site.ts` is also imported by `vite.config.ts` (Node): keep it free of local imports.
- **Services, prices, lengths, hours, address, phone and email are not content:** they come from the engine. Never hard-code one in copy or a component, nor a currency symbol or locale.
- **Every Book button** calls `startBooking()` (App): it opens the window, or, while online booking is off, unconfigured or failing, leads to the `#book` section and its contact details.
- **Pictures:** the bundled ones are AI-made illustrations (`PHOTOS.md`). The footer says so for as long as one of them is still shown (`src/components/parts/Disclosure.tsx`): keep that line. Never present one as the real business, its people or its work.
- **Style:** plain CSS with the tokens; no UI kit. 44 px tap targets, visible focus, the `prefers-reduced-motion` path, every text and background pair at 4.5:1. The brand colour is owner-editable: use `--accent` with `--on-accent`, and `--accent-ink` / `--accent-light` for small text.
- Never put `rotate`, `translate` or `scale` in the same CSS rule as `transform`: the minifier drops the first.
- The public site stays one page (sections + booking window); no client-side path routes.

### This design

- There is one thread of water at a time, it is vertical, and it lands on something.
- The live water only plays on the photographs that came with the site, because `Hero.tsx` and `Book.tsx` say where the thread lands in each. If you change those pictures in the code, change those numbers too.
- Only the first headline is turned. Keep it short.
- The character 間 is drawn from a small part of the Shippori Mincho font that ships with the site. It is the only Japanese character on the page. If your name does not contain it, take the section out rather than swapping in a character you are not sure of.
- The words on the shelf stand on its edge, at three fifths of the photograph's height.
- No beige, stones, orchids or bamboo, no rounded corners, no labels above headings.

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5416
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
npm run lint
```

Connecting a backend (Supabase, email) follows INTEGRATION.md §11, only with the owner's go-ahead.
