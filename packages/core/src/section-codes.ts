// Where an exam section's three-letter code (FAR, AUD, REG, BAR, ISC, or TCP)
// stands on its own in a text, so it can be set in the codes' own typeface.
// On the site, that is .cpab-code (apps/web/src/css/custom.css):
// apps/web/plugins/rehype-section-codes.ts finds the codes in the chapters with
// this, and apps/web/src/components/SectionCode those in the interface.
//
// A code inside a longer name is left as it is: a question's ID
// (MCQ-FAR-00001), TCP where it is the network protocol (TCP/IP, TCP 443), or
// ISC where it is the software license (ISC License).

const CODE = /(?<![\w/-])(?:FAR|AUD|REG|BAR|ISC(?!\s+[Ll]icense)|TCP(?!\s*(?:\/|\d|port|connection|handshake)))(?![\w/-])/g;

export type Piece = { text: string; code: boolean };

/** A text cut at its codes, or null when it has none. */
export function splitCodes(text: string): Piece[] | null {
  const pieces: Piece[] = [];
  let end = 0;
  for (const match of text.matchAll(CODE)) {
    if (match.index > end) pieces.push({ text: text.slice(end, match.index), code: false });
    pieces.push({ text: match[0], code: true });
    end = match.index + match[0].length;
  }
  if (pieces.length === 0) return null;
  if (end < text.length) pieces.push({ text: text.slice(end), code: false });
  return pieces;
}

/** The same for a piece of HTML, such as a heading in a table of contents:
 *  only its text, never what is inside a tag. */
export function markCodes(html: string): string {
  return html.replace(/<[^>]*>|[^<]+/g, (part) =>
    part.startsWith("<")
      ? part
      : (splitCodes(part) ?? [{ text: part, code: false }])
          .map((piece) => (piece.code ? `<span class="cpab-code">${piece.text}</span>` : piece.text))
          .join(""),
  );
}
