import Image from "next/image";
import Link from "next/link";
import { media } from "@/content/media";
import type { Service } from "@/content/services";

/**
 * Bento grid of service tiles (after 21st.dev bento feature grids): the first tile is a wide
 * photo tile, the rest are compact; every tile has a pointer-tracked glow border (data-tilt
 * feeds --mx / --my) and the arrow turns on hover.
 */
export function ServiceBento({ items, numberOf }: { items: Service[]; numberOf: (s: Service) => number }) {
  const layout = `bento-${Math.min(items.length, 4)}`;
  return (
    <ul className={`bento ${layout}`} data-anim="tilt">
      {items.map((s, i) => {
        const m = media[s.image];
        return (
          <li key={s.slug} className={`bento-cell${i === 0 ? " is-hero" : ""}`}>
            <Link href={`/services/${s.slug}`} className="card bento-tile glow-border" data-tilt>
              <span className="bento-media">
                <Image src={m.src} alt="" width={m.w} height={m.h} sizes={i === 0 ? "(max-width: 900px) 100vw, 60vw" : "(max-width: 900px) 100vw, 30vw"} loading="lazy" />
              </span>
              <span className="bento-top">
                <span className="label">{String(numberOf(s)).padStart(2, "0")}</span>
                <span className="card-arrow" aria-hidden="true">
                  ↗
                </span>
              </span>
              <span className="bento-copy">
                <h3>{s.title}</h3>
                <p>{s.short}</p>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
