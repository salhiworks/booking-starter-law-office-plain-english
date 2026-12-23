/** One line of the first screen: a stretch of the legal sentence, the words in it that are explained, and what they mean. */
export interface Clause {
  before: string;
  words: string;
  after: string;
  means: string;
}

/**
 * Cuts the legal sentence into one clause per note. Each clause starts right after the punctuation that follows
 * the previous explained words, so "The party of the first part" and "may attend upon counsel" stay whole.
 * A note whose words are not in the sentence is skipped; with no match at all the sentence stays in one piece
 * beside all the notes, so an owner's edit never breaks the page.
 */
export function clauses(title: string, notes: readonly { words: string; means: string }[]): Clause[] {
  const text = title.replace(/\*/g, '');
  const lower = text.toLowerCase();
  const found: { start: number; end: number; means: string }[] = [];
  let from = 0;
  for (const note of notes) {
    const words = note.words.trim();
    const at = words ? lower.indexOf(words.toLowerCase(), from) : -1;
    if (at < 0) continue;
    found.push({ start: at, end: at + words.length, means: note.means });
    from = at + words.length;
  }
  if (!found.length) return [{ before: text, words: '', after: '', means: notes.map((n) => n.means.trim()).filter(Boolean).join(' ') }];
  let begin = 0;
  return found.map((f, i) => {
    const next = found[i + 1];
    const gap = next ? /^\S*\s*/.exec(text.slice(f.end, next.start)) : null;
    const stop = next ? f.end + (gap?.[0].length ?? 0) : text.length;
    const clause = { before: text.slice(begin, f.start), words: text.slice(f.start, f.end), after: text.slice(f.end, stop), means: f.means };
    begin = stop;
    return clause;
  });
}
