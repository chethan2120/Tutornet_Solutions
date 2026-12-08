import type { MediaKey } from "@/content/media";

// Content blocks for service pages built as a run of "chapters" (Language & Linguistic,
// Multimedia Localization, the domain pages, E-learning and BPO). Each chapter is one page
// section; its blocks render in order inside it. Copy lives in service-pages.ts.

type Head = { title?: string; lead?: string };

export type CardItem = {
  code?: string;
  /** Small tag line above the title. */
  tag?: string;
  title: string;
  /** Emoji shown in a floating badge at the top of the card. */
  emoji?: string;
  body?: string;
  list?: string[];
  /** A worked example, shown in monospace at the foot of the card. */
  example?: string;
  exampleLabel?: string;
  image?: MediaKey;
};

export type FlowStep = { code?: string; title: string; sub?: string; options?: { title: string; sub?: string }[] };

export type PairRow = { k: string; v: string; tone?: "bad" | "good"; lang?: string };
export type PairItem = { tag: string; meta?: string; body?: string; rows: PairRow[] };

export type LinkItem = { title: string; sub?: string; meta?: string; href: string; cta?: string };

export type RevealCard = { code: string; title: string; tagline: string; body: string; list: string[]; example: string };

export type Block =
  | (Head & { kind: "cards"; items: CardItem[]; cols?: 2 | 3 | 4; scroll?: boolean; /** Looping ambient animation on the grid. */ live?: boolean })
  | (Head & { kind: "flow"; steps: FlowStep[]; vertical?: boolean })
  | (Head & { kind: "pairs"; items: PairItem[]; note?: string })
  | (Head & { kind: "checks"; kicker?: string; items: { title: string; body?: string }[] })
  | (Head & {
      kind: "lists";
      columns: { title: string; items: string[]; chips?: boolean }[];
      /** "spread": plain columns become a full-width row of numbered tiles, chip columns a
       *  full-width card beneath (label + count left, chips right), so neither side sits half empty. */
      layout?: "spread";
    })
  | (Head & { kind: "chips"; items: string[]; big?: boolean; cta?: { label: string; href: string } })
  | (Head & { kind: "links"; label?: string; items: LinkItem[] })
  | (Head & { kind: "reveal"; items: RevealCard[] })
  | (Head & { kind: "tree"; root: string; branches: { title: string; items: string[] }[]; footLabel: string; foot: string[] })
  | (Head & {
      kind: "equation";
      name: string;
      note: string;
      /** Each term of the formula, with the capabilities it stands for. `op` joins it to the term before. */
      terms: { base: string; power?: string; op?: string; title?: string; links: { label: string; href: string }[] }[];
    })
  | (Head & {
      kind: "tokens";
      label: string;
      badge: string;
      speaker: string;
      time: string;
      tokens: { t: string; lang: string }[];
      legend: Record<string, string>;
      tag: string;
      stats: { value: string; label: string }[];
      note?: string;
    })
  | (Head & {
      kind: "transcript";
      label: string;
      audio: { embed: string; href: string; meta: { k: string; v: string }[] };
      lines: { speaker: string; text: string }[];
      metadata: { k: string; v: string }[];
      tags: string[];
      structure: string[];
      note: string;
      more: string;
    })
  | (Head & { kind: "index"; links: { label: string; href: string }[] })
  | (Head & { kind: "greetings" })
  | (Head & { kind: "statement"; cta: { label: string; href: string } });

export type Chapter = {
  id: string;
  /** Label in the sticky section bar; false keeps the chapter out of it. Defaults to `label`. */
  nav?: string | false;
  label: string;
  title: string;
  accent?: string;
  lead?: string;
  image?: MediaKey;
  blocks: Block[];
};
