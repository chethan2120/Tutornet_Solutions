import type { CSSProperties, ReactNode } from "react";

export type GridFeature = {
  title: string;
  body: ReactNode;
  /** Short code in the corner, e.g. "01". */
  code?: string;
  /** A small tag line above the title (focus area, tier name…). */
  tag?: ReactNode;
  /** Emoji shown in a floating badge in the top-left corner (decorative). */
  emoji?: string;
  /** Extra content at the foot of the cell (chips, meta). */
  foot?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

/** Deterministic pseudo-random squares so server and client markup always match. */
function squares(seed: number, count = 5): [number, number][] {
  let s = seed * 9301 + 49297;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: count }, () => [Math.floor(rnd() * 4) + 7, Math.floor(rnd() * 6) + 1]);
}

function GridPattern({ seed }: { seed: number }) {
  const id = `gp-${seed}`;
  return (
    <span className="fg-pattern" aria-hidden="true">
      <svg>
        <defs>
          <pattern id={id} width="20" height="20" patternUnits="userSpaceOnUse" x="-12" y="4">
            <path d="M.5 20V.5H20" fill="none" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" strokeWidth="0" fill={`url(#${id})`} />
        <svg x="-12" y="4" className="fg-squares">
          {squares(seed).map(([x, y], i) => (
            <rect key={i} strokeWidth="0" width="21" height="21" x={x * 20} y={y * 20} />
          ))}
        </svg>
      </svg>
    </span>
  );
}

/**
 * One cell of the grid. Hover treatment after 21st.dev / Aceternity "Feature Section With Hover
 * Effects": a brand wash fades up, the accent bar beside the title grows and lights up, the
 * title slides right, and the grid-pattern squares and code badge light up.
 */
export function FeatureCell({ f, seed, headingLevel = 3, hidden, index }: { f: GridFeature; seed: number; headingLevel?: 3 | 4; hidden?: boolean; index?: number }) {
  const H = headingLevel === 4 ? "h4" : "h3";
  const style = index === undefined ? f.style : ({ ...f.style, ["--i" as string]: index } as CSSProperties);
  return (
    <li className={`fg-cell${f.className ? ` ${f.className}` : ""}`} style={style} hidden={hidden}>
      <GridPattern seed={seed} />
      <span className="fg-wash" aria-hidden="true" />
      <span className="fg-top">
        {f.emoji ? (
          <span className="fg-emoji" aria-hidden="true">
            {f.emoji}
          </span>
        ) : f.tag ? (
          <span className="fg-tag">{f.tag}</span>
        ) : (
          <span />
        )}
        {f.code && <span className="fg-code">{f.code}</span>}
      </span>
      <div className="fg-text">
        <H className="fg-title">
          <span className="fg-bar" aria-hidden="true" />
          <span className="fg-title-text">{f.title}</span>
        </H>
        <div className="fg-body">{f.body}</div>
      </div>
      {f.foot && <div className="fg-foot">{f.foot}</div>}
    </li>
  );
}

/**
 * Grid feature cards (after 21st.dev "Grid Feature Cards"): one bordered grid split by dashed
 * dividers, each cell with a faint grid pattern. Cells cascade in diagonally (data-anim="grid"),
 * a spotlight follows the pointer across the whole grid (data-spot), and a lone last cell
 * stretches to fill its row so there are never empty slots.
 */
export function FeatureGrid({
  items,
  cols = 3,
  seed = 1,
  headingLevel = 3,
  label,
  anim = "grid",
  live,
}: {
  items: GridFeature[];
  cols?: 2 | 3 | 4;
  seed?: number;
  headingLevel?: 3 | 4;
  label?: string;
  /** Entrance animation (see motion-provider): the default diagonal cascade, or another so
   *  neighbouring grids on one page don't all enter the same way. */
  anim?: "grid" | "tilt" | "flip" | "curtain" | "alt";
  /** Looping ambient motion once the grid is on screen: a highlight passes from cell to cell
   *  (accent bar, light beam, squares), emojis float, example boxes shimmer. */
  live?: boolean;
}) {
  return (
    <ul
      className={`fg fg-${cols}${live ? " fg-live" : ""}`}
      style={live ? ({ ["--n" as string]: items.length } as CSSProperties) : undefined}
      data-anim={anim}
      data-spot
      aria-label={label}
    >
      {items.map((f, i) => (
        <FeatureCell key={f.title} f={f} seed={seed * 31 + i} headingLevel={headingLevel} index={live ? i : undefined} />
      ))}
    </ul>
  );
}
