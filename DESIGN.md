# Plain English: the design of Okafor Lindqvist Law

## The idea

A document that explains itself. The law speaks in the text column, in upright black serif. Next to it, in the margin, somebody says the same thing the way you would say it across a table, in blue italic. The visitor learns the rule from the first sentence and then reads the whole page with it: the fees, the first meeting, the small print, even the phone number.

The site has two voices and never mixes them:

- **The document**: Source Serif 4, upright, ink. It is allowed to be pompous.
- **The margin**: Source Serif 4 italic, carbon blue on paper or white on carbon blue. It is short, plain and a little dry. It never explains the law, only what the words mean and what will happen in the room.

## Colours

| Name | Value | Role |
| --- | --- | --- |
| Paper | `#F7F7F4` | The page |
| White | `#FFFFFF` | Letters, the first meeting, the Book block in the booking section |
| Ink | `#111214` | The document's voice, "What to bring", the small print, the Book block on the first screen |
| Carbon blue | `#2539AE` | The margin: a solid column on the first screen, the booking section, the side of the booking window. Italic notes on paper. The owner can change it |
| Pale carbon | `#E1E5F5` | The back of the carbon sheet: behind the letters and in chosen states |
| Soft ink | `#2C2E33` | Reading text |
| Muted ink | `#5B5E66` | Small labels |

Blue always means the margin. It is never decoration and never used for the document's own words.

## Type

Source Serif 4 with its optical size axis, so the enormous sentence is drawn finer than reading text. Light weights at large sizes, regular below 1.5rem. Source Sans 3 for small practical things: lengths, labels, navigation, forms. Nothing on the page is in capitals.

The first sentence sets the scale of the page. All its measures come from one size (`--law` in `src/styles/site.css`), which is worked out from both the width and the height of the window, so the sentence, its rules and the notes stay on the same lines at every size.

## Composition, from top to bottom

1. **The sentence.** Five lines of legal English on paper. Three phrases are underlined and each rule runs on into the blue margin, where the meaning stands on the same line. Read down the margin and it is one sentence: "You can sit down with a lawyer this week." Book is a black block at the foot of the margin.
2. **The letters.** Four letters lie on a pale sheet, partly over each other and slightly askew. Each has a note in its margin and the meeting that answers it.
3. **The stack and the schedule.** A strip of photographed paper edges with "We read all of it." standing on it, then the fees as a ledger, A1 to A6, with the reason to come in the left margin.
4. **The first meeting.** Here the voices swap size: the clause is small, the plain English is huge.
5. **The table.** One full-width photograph with three notes and three fine leader lines. Under it, on ink, what to bring as Exhibits A to E.
6. **Questions.** Run-in, like definitions in a contract: the question in italic, the answer straight after it.
7. **The signature block.** A whole blue section with blanks to fill in: meeting, length and fee, next free day and hour. The white block signs it.
8. **The premises.** Address, the whole week's hours, a lit office door, and the phone number as wide as the page.
9. **The small print**, set large.

## Signature

Point at an underlined phrase, or reach it with the keyboard, and the rest of the sentence steps back while its meaning stays bright in the margin. On a phone the meanings are printed under each phrase, so nothing depends on a tap; touching a phrase gives the same emphasis.

## Motion

Only colour, opacity and transform. The letters slide apart when one is pointed at, so the covered lines can be read. Nothing waits for scrolling and nothing moves by itself. With reduced motion every change is immediate.

## Phones and tablets

The margin becomes bands across the page between the lines of the sentence. Letters lie one under the other and can be read whole. Schedule notes become headings above each group. Book stays in the header. The table has its own upright photograph with its own note positions.

In the Live Demo the first screen also leaves a strip free for the demo's floating bar (`--screen` and `--bar`). A real website has no bar and uses the whole window.

## What not to do

- No scales, gavels, columns, handshakes or skylines.
- No notes that give advice, predict an outcome or claim a specialism. The margin says what a word means, not what to do.
- No blue headlines in upright type, and no black notes in italic.
- No labels above headings, no cards in a row, no icons, no rounded corners, no shadows.
- Do not hide a meaning behind a click. The translations are always on the page.
- Keep the first sentence to about sixty characters and three phrases. A longer one gets smaller, not better.

## Review rounds

Pictures were taken at 1440, 1280, 1024, 768, 390 and 360 pixels, plus 1920 and 375×667 for the first screen.

1. **First screen alone.** Rules did not meet the margin, the notes were too quiet and the margin was pale. The margin became solid blue, the rules became continuous, and the headline changed so that its meanings read as one sentence.
2. **Whole page, first pass.** Weakest: covered letters looked like a mistake, the signature block had an empty quarter and a stranded "AM", notes on black were too dim, the phone number stopped short of the edge, and phone headings touched photographs. All redrawn. The "Change" links in the booking window were unreadable on blue and were fixed.
3. **Whole page, second pass, with hover, focus and the phone menu.** Letters were cut off at 1024, keyboard focus covered the line above, the phone menu had an empty half and the footer was squeezed. Letters now size themselves from the page, focus is a thick underline, and the menu ends with the phone number.
4. **With the Live Demo bar, long service names and automatic checks.** The bar covered Book; the first screen now leaves room for it. Links on phones grew to 44 pixels, and the page no longer scrolls sideways at 320. On phones the margin's words now start their own line, the phone number stays inside the page, and no service name breaks at its hyphen.
