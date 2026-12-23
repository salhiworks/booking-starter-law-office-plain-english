# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this law office website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. America/Los_Angeles>
Spelling and currency: <e.g. en-US, USD>
What kind of law office it is, in a few words: <e.g. two lawyers who help small shops and their landlords>
One legal sentence that is true of your office, and its meaning in three parts: <e.g. The party of the first part may attend upon counsel forthwith. You / can sit down with a lawyer / this week.>
Four first lines people write to you, in made-up words: <e.g. My landlord has sent a new lease and says it's just the usual.>
What happens in a first meeting, step by step: <e.g. We sit down. You start anywhere. We ask the dull questions.>
What people should bring: <e.g. the document, letters about it, photo ID>
Who is licensed, where, and any wording your bar or regulator requires: <e.g. the exact line you have to show>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: the legal sentence, in plain english, introduction, main button
   - The letters: heading, letters
   - Schedule of fees: heading, text, note on the picture
   - The first meeting: heading, clauses
   - The table: note: left chair, note: the document, note: right chair, heading, what to bring
   - Questions: heading, questions
   - Booking: heading, legal line, text
   - Visit: heading, finding us, above the phone number, beside the phone number
   - The small print: heading, lines
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The page claims no licence, no specialism, no awards, no results, no reviews and no years of practice, and it gives no legal advice. Lawyers usually have to show who is licensed and where, and advertising rules differ by state and country: add what your bar or regulator asks for, and have the whole page read by the lawyer responsible for it.
- The page says in plain words that booking a meeting or writing to the office does not create a lawyer-client relationship, and that only a signed agreement does. Keep that text, and have it checked for the place you practise in.
- The booking form asks people to leave out what the matter is about. Keep it that way: details belong in the room, after you have checked that you don't act for the other side.
- "This week" on the first screen has to be true. If your calendar is usually full for longer, change the words in the margin.
- Requests wait for the office to confirm them, so you can check for conflicts first. The page explains why.
- The four letters are examples written for this website, not messages from real clients. Never put a real client's words there without permission.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. Schedule A and the booking window group meetings by the words in their names: first or intro under "If we haven't met", contract, lease, agreement, review or read under "If there's something to read", will, estate, trust, business, company or set-up under "If there's something to set up", follow-up under "If we've already met". Anything else is listed last under "Anything else". Each letter names the meeting that answers it in the Website tab. If you rename a service, change it there too; a letter whose service no longer exists keeps its note and loses its button. In a description, the words after "Good for:" are printed in grey as "For ...".
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Read the small print, the questions and the text beside the booking button with the lawyer who is responsible for the page. They are a careful example, not wording for your state or country.
- Keep the legal sentence to about sixty characters and three phrases, so it stays large.
- Check that the margin is still true after each change: "this week" is a promise about your calendar.
- Add your licence and insurance details to the small print in the Website tab if you have to show them.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Requests wait for you to confirm them (Bookings → Confirm or Decline); switch on instant confirmation in Booking policies if you prefer.
