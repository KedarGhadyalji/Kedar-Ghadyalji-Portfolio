/**
 * What: game-HUD banner that splits the home post-footer into four
 * "levels" (About, Experience, Projects, Contact). Each bar: pixel bracket
 * corners, a LEVEL 0N · EYEBROW label, an N / TOTAL counter, the big title,
 * and a segmented meter that fills further every level — so the three bars
 * together read as a progress gauge for how far down the page you are.
 * Data from: the {level, total, eyebrow, title} props passed in by the
 * caller (see src/data/home.js's `sectionDividers`) — no data of its own.
 * Used by: src/components/PostFooterHome.jsx, once per section.
 */

// Fixed segment count so the meter reads as a chunky arcade gauge; lit segments
// scale with the level, giving even steps.
const SEGMENTS = 15;

// Brighter L-shaped accents at each corner — the "HUD frame" over the box border.
const Corners = () => (
  <>
    <span aria-hidden="true" className="pointer-events-none absolute left-1.5 top-1.5 h-3 w-3 border-l-2 border-t-2 border-[#5ce1e6]" />
    <span aria-hidden="true" className="pointer-events-none absolute right-1.5 top-1.5 h-3 w-3 border-r-2 border-t-2 border-[#5ce1e6]" />
    <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 left-1.5 h-3 w-3 border-b-2 border-l-2 border-[#5ce1e6]" />
    <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 right-1.5 h-3 w-3 border-b-2 border-r-2 border-[#5ce1e6]" />
  </>
);

const SectionDivider = ({ level, total, eyebrow, title }) => {
  const lit = Math.round((level / total) * SEGMENTS);
  const pad = String(level).padStart(2, '0');

  return (
    <section className="relative mb-8 overflow-hidden border-[3px] border-[#3b4176] bg-[#0b0f1f]/90 px-5 py-5 shadow-[6px_6px_0_rgba(4,4,14,0.55)] sm:px-7 sm:py-6">
      <Corners />

      {/* Level label (left) + progress counter (right) */}
      <div className="relative flex items-center justify-between font-source-code-pro text-xs font-bold uppercase tracking-[0.15em] sm:tracking-[0.3em]">
        <span className="text-[#5ce1e6] pixel-shadow">
          Level {pad} <span className="text-[#5ce1e6]/40">·</span> {eyebrow}
        </span>
        <span className="tracking-[0.2em] text-white/70">
          {level} / {total}
        </span>
      </div>

      <h2 className="relative mt-2 text-4xl font-bold leading-none text-white pixel-shadow sm:text-5xl">
        {title}
      </h2>

      {/* Segmented meter — decorative; fills to this level's share of the page.
      */}
      <div aria-hidden="true" className="relative mt-4 flex gap-1">
        {Array.from({ length: SEGMENTS }).map((_, i) => (
          <span
            key={i}
            className={
              i < lit
                ? 'h-2.5 flex-1 bg-[#5ce1e6]'
                : 'h-2.5 flex-1 bg-[#5ce1e6]/15'
            }
          />
        ))}
      </div>
    </section>
  );
};

export default SectionDivider;
