import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const PLAIN = 'Words between *asterisks* are the plain English: they are printed in blue italics.';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Okafor Lindqvist', maxLength: 28, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'The margin, the notes and the buttons. A deep colour works best. Text on it is chosen for you.', default: '#2539ae' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'One sentence of legal English, and what it means in the margin.',
      fields: [
        {
          type: 'text',
          id: 'hero.title',
          label: 'The legal sentence',
          help: 'Short is better: about 60 characters. Keep the words you explain below spelled exactly the same.',
          default: 'The party of the first part may attend upon counsel forthwith.',
          maxLength: 80,
          required: true,
        },
        {
          type: 'list',
          id: 'hero.notes',
          label: 'In plain English',
          itemLabel: 'Note',
          maxItems: 4,
          fields: [
            { type: 'text', id: 'words', label: 'Words in the sentence', default: '', maxLength: 48, required: true },
            { type: 'text', id: 'means', label: 'What they mean', default: '', maxLength: 48, required: true },
          ],
          default: [
            { words: 'party of the first part', means: 'You' },
            { words: 'attend upon counsel', means: 'can sit down with a lawyer' },
            { words: 'forthwith', means: 'this week.' },
          ],
        },
        {
          type: 'longText',
          id: 'hero.intro',
          label: 'Introduction',
          default: 'A small law office in downtown Seattle. We read what you’ve been sent, tell you what it says, and tell you the fee before we start.',
          maxLength: 220,
        },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book a consultation', maxLength: 28, required: true },
      ],
    },
    {
      id: 'letters',
      label: 'The letters',
      description: 'First lines of letters, as clients would write them. Each one leads to a service.',
      fields: [
        { type: 'text', id: 'letters.title', label: 'Heading', help: PLAIN, default: 'It usually starts with a line like one of these.', maxLength: 80, required: true },
        {
          type: 'list',
          id: 'letters.items',
          label: 'Letters',
          itemLabel: 'Letter',
          maxItems: 5,
          fields: [
            { type: 'text', id: 'greeting', label: 'Greeting', default: '', maxLength: 40 },
            { type: 'text', id: 'line', label: 'First line', default: '', maxLength: 120, required: true },
            { type: 'longText', id: 'rest', label: 'The rest of the letter', help: 'Printed small and partly covered by the next letter.', default: '', maxLength: 320, rows: 4 },
            { type: 'text', id: 'service', label: 'Service', help: 'The name of the service that answers it.', default: '', maxLength: 60 },
            { type: 'text', id: 'note', label: 'Your note in the margin', default: '', maxLength: 90 },
          ],
          default: [
            {
              greeting: 'Dear Okafor Lindqvist,',
              line: 'I understand every word of this contract except the important ones.',
              rest: 'It is nineteen pages long. They are friendly people and they would like it back by Friday, signed. I have read page eleven four times now. It says I shall hold them harmless, which I had hoped was the other way round.',
              service: 'Contract Read-Through',
              note: 'We’ll read it with you. All of it.',
            },
            {
              greeting: 'Dear Sir or Madam,',
              line: 'My landlord has sent a new lease and says it’s just the usual.',
              rest: 'The rent is where I expected it to be. What I did not expect is clause 14, which seems to say that the roof is my problem. I run a shoe repair shop. I have never once been on the roof.',
              service: 'Lease Review',
              note: 'Bring the old lease too.',
            },
            {
              greeting: 'Hello,',
              line: 'We have a house, a boat, a very old dog, and no will.',
              rest: 'We keep saying we’ll do it in the spring. It has been spring three times. My wife says the boat should go to her brother, and her brother says he would rather have the dog.',
              service: 'Wills & Estates Meeting',
              note: 'Bring a list, even a messy one.',
            },
            {
              greeting: 'Hi there,',
              line: 'My sister and I are opening a bakery. So far we’ve shaken hands on it.',
              rest: 'She is putting in the money and I am putting in the ovens, and neither of us has said out loud what happens if one of us wants to stop. We open in May. We would like to still have Thanksgiving together.',
              service: 'Business Set-up Meeting',
              note: 'Both of you should come.',
            },
          ],
        },
      ],
    },
    {
      id: 'services',
      label: 'Schedule of fees',
      description: 'The heading above your services. The services themselves are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', help: PLAIN, default: 'Schedule A *What it costs*', maxLength: 60, required: true },
        {
          type: 'longText',
          id: 'services.intro',
          label: 'Text',
          default: 'A fixed fee for each meeting or call, paid to the office directly. If you need more from us afterwards, we write down what we’d do and what it costs, and you decide.',
          maxLength: 240,
        },
        {
          type: 'image',
          id: 'services.photo',
          label: 'Wide picture',
          help: 'Very wide and low.',
          default: { src: '/photos/pages-1200.webp', alt: 'The edge of a thick contract, hundreds of pages seen from the side, with a blue pencil lying on top', width: 1200, height: 450 },
          aspectRatio: 2.67,
        },
        { type: 'text', id: 'services.photoNote', label: 'Note on the picture', default: 'We read all of it.', maxLength: 40 },
      ],
    },
    {
      id: 'meeting',
      label: 'The first meeting',
      description: 'The clause is small, what it means is large.',
      fields: [
        { type: 'text', id: 'meeting.title', label: 'Heading', help: PLAIN, default: 'Conduct of the first meeting', maxLength: 80, required: true },
        {
          type: 'list',
          id: 'meeting.clauses',
          label: 'Clauses',
          itemLabel: 'Clause',
          maxItems: 7,
          fields: [
            { type: 'longText', id: 'clause', label: 'Legal English', default: '', maxLength: 180, rows: 2, required: true },
            { type: 'text', id: 'plain', label: 'Plain English', default: '', maxLength: 70, required: true },
          ],
          default: [
            { clause: 'The parties shall convene at the premises at the hour appointed.', plain: 'We sit down.' },
            { clause: 'The client shall recite the facts in such order as the client sees fit.', plain: 'You start anywhere.' },
            { clause: 'Counsel may put such further questions as counsel deems material.', plain: 'We ask the dull questions.' },
            { clause: 'Counsel shall set out the courses open to the client, together with the merits of each.', plain: 'You hear your options, in words you’d use.' },
            { clause: 'No further work shall be undertaken save by written agreement as to scope and fee.', plain: 'Nothing else starts until you’ve seen the price.' },
          ],
        },
        {
          type: 'image',
          id: 'meeting.photo',
          label: 'Picture',
          default: { src: '/photos/hands-800.webp', alt: 'Two hands turning a page of a long document at a dark wooden table', width: 800, height: 1000 },
          aspectRatio: 0.8,
        },
      ],
    },
    {
      id: 'table',
      label: 'The table',
      description: 'The large photograph with notes on it, and what to bring.',
      fields: [
        {
          type: 'image',
          id: 'table.photo',
          label: 'Large picture',
          help: 'The three notes below point at places in the original photograph. They are left out when you use your own.',
          default: { src: '/photos/table-1400.webp', alt: 'A walnut table with a chair at each end, a stapled document and a glass of water, in soft window light', width: 1400, height: 788 },
          aspectRatio: 1.78,
        },
        { type: 'text', id: 'table.left', label: 'Note: left chair', default: 'Your chair', maxLength: 24 },
        { type: 'text', id: 'table.middle', label: 'Note: the document', default: 'every page, even the ones nobody reads', maxLength: 48 },
        { type: 'text', id: 'table.right', label: 'Note: right chair', default: 'Ours', maxLength: 24 },
        { type: 'text', id: 'table.title', label: 'Heading', help: PLAIN, default: 'What to bring', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'table.bring',
          label: 'What to bring',
          itemLabel: 'Thing',
          maxItems: 6,
          fields: [{ type: 'text', id: 'text', label: 'Thing', default: '', maxLength: 110, required: true }],
          default: [
            { text: 'The document itself, on paper or on your phone.' },
            { text: 'Letters and emails about it, if there are any.' },
            { text: 'The date you have to answer by.' },
            { text: 'Photo ID.' },
            { text: 'Your questions, written down. People forget the best one.' },
          ],
        },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      description: 'Your clients ask in the margin, you answer in the text.',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', help: PLAIN, default: 'Asked in the margin', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'questions.items',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 9,
          fields: [
            { type: 'text', id: 'question', label: 'Question', default: '', maxLength: 90, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 380, rows: 3, required: true },
          ],
          default: [
            {
              question: 'Are you my lawyers once I’ve booked?',
              answer: 'Not yet. You’ve booked a meeting. We act for you only when both sides have signed an agreement that says what we’ll do and what it costs.',
            },
            {
              question: 'Why isn’t my time confirmed straight away?',
              answer: 'We check two things first: the calendar, and that we don’t already act for the other side. We may write back and ask who is involved. Names only, please.',
            },
            {
              question: 'Can I bring someone?',
              answer: 'Yes. We may ask them to wait outside for part of it, and we’ll tell you why before we do.',
            },
            {
              question: 'Does the fee cover letters and documents?',
              answer: 'It covers the meeting. If you’d like us to write or send something afterwards, you get a price for that first.',
            },
            {
              question: 'What if I need to move it?',
              answer: 'Call or email the office and we’ll find another time.',
            },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The booking section, laid out like the end of a contract, and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: 'Also the title of the booking window.', default: 'Put a date on it.', maxLength: 48, required: true },
        { type: 'longText', id: 'book.clause', label: 'Legal line', default: 'In witness whereof, the parties have agreed upon a day and an hour.', maxLength: 140 },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'Booking a meeting doesn’t make us your lawyers yet, so please leave the details of your matter out of the form. Tell us in the room.', maxLength: 240 },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: PLAIN, default: 'The premises *Come on up*', maxLength: 60, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'Take the elevator to nine and turn left. Ours is the door with the light on. If stairs or doors are a problem, call and we’ll come down to meet you.', maxLength: 320 },
        { type: 'text', id: 'visit.phoneClause', label: 'Above the phone number', default: 'Time being of the essence,', maxLength: 60 },
        { type: 'text', id: 'visit.phoneNote', label: 'Beside the phone number', default: 'we answer the phone.', maxLength: 60 },
        {
          type: 'image',
          id: 'visit.photo',
          label: 'Picture',
          default: { src: '/photos/door-800.webp', alt: 'An old office door with a frosted glass pane, glowing with light at the end of a corridor', width: 800, height: 1000 },
          aspectRatio: 0.8,
        },
      ],
    },
    {
      id: 'print',
      label: 'The small print',
      description: 'Have these lines checked against the rules where you practice before you publish.',
      fields: [
        { type: 'text', id: 'print.title', label: 'Heading', help: PLAIN, default: 'The small print *at a size you can read*', maxLength: 70, required: true },
        {
          type: 'list',
          id: 'print.items',
          label: 'Lines',
          itemLabel: 'Line',
          maxItems: 8,
          fields: [{ type: 'longText', id: 'text', label: 'Text', default: '', maxLength: 220, rows: 2, required: true }],
          default: [
            { text: 'This website is information about our office. It is not legal advice.' },
            { text: 'Booking a meeting or writing to us does not create a lawyer–client relationship. A signed agreement does.' },
            { text: 'Until then, please don’t send us anything confidential.' },
            { text: 'We can’t promise how a matter will end.' },
          ],
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', default: 'Contracts, leases, wills and small companies, explained.', maxLength: 90 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Okafor Lindqvist Law · A plain-English law office in Seattle', maxLength: 70, required: true },
        {
          type: 'longText',
          id: 'seo.description',
          label: 'Description',
          default: 'A small Seattle law office for contracts, leases, wills and new businesses. See what each meeting covers and costs, and book a consultation online.',
          maxLength: 170,
          required: true,
        },
      ],
    },
  ],
});
