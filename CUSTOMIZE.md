# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this Japanese head spa website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. America/Los_Angeles>
Spelling and currency: <e.g. en-US, USD>
What your name means, in one plain sentence: <e.g. Mizunoma: the room where the water is>
The minutes of one visit, from the door to the end: <e.g. 0 shoes off, 10 comb, 20 water, 40 temples, 55 tea>
Whether people leave with dry or damp hair: <e.g. damp, unless they ask>
Who should call before booking: <e.g. new color, braids, extensions, a hairpiece>
How people find the door: <e.g. look for the blue curtain>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, main link
   - The hour: heading, moments
   - The name: heading, text, second text
   - Menu: heading, text
   - Your scalp: heading, left of the parting, heading, right of the parting, left text, right text, products: heading, products: text
   - Before you come: heading, good to know
   - Booking: heading, ritual whose next free time is shown
   - Visit: heading, finding us
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The page claims nothing about hair growth, scalp conditions or health, and shows no licences, awards or years of trading. If your state or country asks a head spa to display a licence, add it in your own words.
- It says a sore or broken scalp should heal and see a doctor first. Have that text checked for your area and your insurance.
- The minutes in The hour are the example's own. Put yours in the Website tab before you publish.
- The page says the oil is not for sale. If you sell products, change that text.
- The form asks for a name, an email and an optional phone number and note. It asks people to leave out health and card details.
- Prices are paid at the spa. The page never suggests paying online.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. Every ritual is one board, in the order of the dashboard. How far a board is wet is its length against the longest one, so nothing has to be set by hand. More than six rituals stand in two rows. A line starting with “Good for:” in the description is shown in the booking window only.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Change the shelf text if you sell anything. “The whole range.” is only true with one bottle.
- The visit text says a curtain hangs out when you are open. Change it if yours does not.
- Your own first photo is shown still, without the moving water. That is expected.
- If your name does not contain 間, take The name out of `src/App.tsx`, or have a Japanese reader choose the right character.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Bookings are confirmed at once; switch to requests in Booking policies if you prefer to check each one.
