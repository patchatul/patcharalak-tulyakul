const BASE_DELAY = 0.5; // seconds after page load before the first letter flips
const STAGGER = 0.05; // seconds between letters

/**
 * Text whose letters flip into FontPat one after another (see .name-flip in
 * globals.css).
 * The FontPat size is a fixed multiple of the normal text size (--pat-size,
 * default in globals.css), so it stays the same at every screen width.
 * `offset` = number of letters before this word, so separate words keep
 * flipping as one continuous wave.
 */
export default function FlipText({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <span className="name-flip" aria-hidden="true">
      {Array.from(text).map((ch, i) => (
        <span
          key={i}
          className="name-flip-letter"
          style={{ "--d": `${BASE_DELAY + (offset + i) * STAGGER}s` } as React.CSSProperties}
        >
          <span className="name-flip-front">{ch === " " ? " " : ch}</span>
          <span className="name-flip-back">{ch === " " ? " " : ch}</span>
        </span>
      ))}
    </span>
  );
}
