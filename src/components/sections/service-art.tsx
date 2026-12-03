import type { ReactNode } from "react";
import type { Illustration } from "@/content/service-details";

/**
 * Small line illustrations for service-page cards. Colours come from CSS classes
 * (see "Service page illustrations" in globals.css) so they follow the theme.
 */
const art: Record<Illustration, ReactNode> = {
  egocentric: (
    <>
      {/* Viewfinder corners, a cup in view and two hands from the bottom: a first-person shot. */}
      <path className="s-acc" d="M30 34v-14h18M210 34v-14h-18M30 116v14h18M210 116v14h-18" />
      <circle className="f-acc" cx="44" cy="44" r="3.5" />
      <text className="t-dim" x="52" y="47">REC</text>
      <rect className="s-ice f-soft" x="104" y="56" width="32" height="34" rx="4" />
      <path className="s-ice" d="M136 64h8a7 7 0 0 1 0 14h-8" />
      <path className="s-line" d="M60 130c6-22 22-34 44-38M180 130c-6-22-22-34-44-38" />
      <path className="s-acc" d="M96 92h-10M144 92h10" />
    </>
  ),
  ocr: (
    <>
      <rect className="s-line f-panel" x="70" y="16" width="100" height="118" rx="6" />
      {[34, 48, 62, 76, 90, 104].map((y, i) => (
        <rect key={y} className="f-dim" x="82" y={y} width={i % 3 === 2 ? 50 : 76} height="5" rx="2.5" />
      ))}
      <rect className="s-acc" x="78" y="44" width="84" height="13" rx="3" />
      <rect className="s-acc" x="78" y="86" width="84" height="13" rx="3" />
      <path className="s-ice glow" d="M58 70h124" />
      <text className="t-acc" x="176" y="54">TEXT</text>
    </>
  ),
  medical: (
    <>
      <rect className="s-acc f-soft" x="26" y="26" width="84" height="50" rx="12" />
      <path className="s-acc" d="M44 76l-6 14 18-14" />
      <path className="s-ice" d="M68 39v24M56 51h24" />
      <rect className="s-line f-panel" x="130" y="74" width="84" height="50" rx="12" />
      <path className="s-line" d="M196 124l6 14-18-14" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} className="f-ice" x={144 + i * 8} y={99 - [6, 12, 4, 14, 8, 11, 5, 9][i]} width="4" height={[6, 12, 4, 14, 8, 11, 5, 9][i] * 2} rx="2" />
      ))}
    </>
  ),
  multilingual: (
    <>
      {Array.from({ length: 26 }, (_, i) => {
        const h = 6 + Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.37)) * 34;
        return <rect key={i} className={i % 5 === 0 ? "f-ice" : "f-acc"} x={20 + i * 7.8} y={75 - h / 2} width="4" height={h} rx="2" />;
      })}
      {["अ", "A", "த", "ক", "ગ"].map((g, i) => (
        <text key={g} className="t-glyph" x={34 + i * 42} y={i % 2 ? 136 : 30}>
          {g}
        </text>
      ))}
    </>
  ),
  labelling: (
    <>
      <path className="s-ice f-soft" d="M62 98l12-24h80l16 24v14H62z" />
      <circle className="s-ice f-panel" cx="88" cy="114" r="10" />
      <circle className="s-ice f-panel" cx="150" cy="114" r="10" />
      <rect className="s-acc dash" x="52" y="62" width="130" height="66" rx="2" />
      <rect className="f-acc" x="52" y="44" width="58" height="18" rx="3" />
      <text className="t-on" x="60" y="57">Vehicle</text>
    </>
  ),
  classification: (
    <>
      {[40, 104, 168].map((x, i) => (
        <g key={x}>
          <path className="s-line" d={`M${x} 70v56h40v-56`} />
          <text className="t-dim" x={x + 4} y="142">{["CAT A", "CAT B", "CAT C"][i]}</text>
        </g>
      ))}
      {[
        [52, 116, "f-acc"], [66, 116, "f-acc"], [59, 104, "f-acc"],
        [116, 116, "f-ice"], [130, 116, "f-ice"],
        [180, 116, "f-brand"], [194, 116, "f-brand"], [187, 104, "f-brand"], [187, 92, "f-brand"],
      ].map(([x, y, c], i) => (
        <circle key={i} className={c as string} cx={x as number} cy={y as number} r="6" />
      ))}
      <circle className="f-ice" cx="120" cy="28" r="7" />
      <path className="s-acc dash" d="M120 38c0 14 4 26 4 40" />
    </>
  ),
  segmentation: (
    <>
      <rect className="s-line" x="30" y="20" width="180" height="110" rx="6" />
      <path className="f-soft s-acc" d="M30 96c30-10 52-30 82-30s58 24 98 18v40a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6z" />
      <path className="f-ice-soft s-ice" d="M70 76l26-38 26 34z" />
      <circle className="f-brand-soft s-acc" cx="168" cy="48" r="14" />
      {[50, 90, 130, 170].map((x) => (
        <path key={x} className="s-line dash" d={`M${x} 20v110`} />
      ))}
    </>
  ),
  validation: (
    <>
      {[30, 62, 94].map((y, i) => (
        <g key={y}>
          <rect className="s-line f-panel" x="40" y={y} width="160" height="24" rx="6" />
          <rect className="f-dim" x="74" y={y + 10} width={[90, 70, 100][i]} height="5" rx="2.5" />
          {i === 1 ? (
            <path className="s-warn" d={`M50 ${y + 7}l10 10M60 ${y + 7}l-10 10`} />
          ) : (
            <path className="s-ok" d={`M49 ${y + 12}l5 5 9-10`} />
          )}
        </g>
      ))}
      <path className="s-acc" d="M206 74h12M212 68l6 6-6 6" />
      <text className="t-acc" x="40" y="140">3 checked · 1 corrected</text>
    </>
  ),
  lidar: (
    <>
      {Array.from({ length: 90 }, (_, i) => {
        const x = 16 + ((i * 37) % 208);
        const y = 70 + Math.sin(i * 1.7) * 22 + (((i * 13) % 30) - 15);
        return <circle key={i} className={i % 4 ? "f-dim" : "f-ice"} cx={x} cy={y} r="1.6" />;
      })}
      <path className="s-acc" d="M92 58h58l18-14h-58zM92 58v40h58V58M150 98l18-14V44M92 98l18-14h58M110 84V44" />
      <text className="t-acc" x="100" y="120">Vehicle · 3D</text>
    </>
  ),
  imageSeg: (
    <>
      <rect className="s-line" x="30" y="20" width="180" height="110" rx="6" />
      {Array.from({ length: 12 }, (_, c) =>
        Array.from({ length: 7 }, (_, r) => {
          const inside = (c - 5.5) ** 2 / 20 + (r - 3.5) ** 2 / 6 < 1;
          return inside ? <rect key={`${c}-${r}`} className={c < 6 ? "f-acc-soft" : "f-ice-soft"} x={36 + c * 14} y={28 + r * 14} width="13" height="13" /> : null;
        }),
      )}
      <ellipse className="s-acc" cx="120" cy="77" rx="62" ry="36" />
      <path className="s-ice" d="M120 41v72" />
    </>
  ),
  entity: (
    <>
      {[34, 64, 94].map((y) => (
        <rect key={y} className="f-dim" x="28" y={y} width="184" height="6" rx="3" />
      ))}
      <rect className="f-acc-soft s-acc" x="58" y="28" width="56" height="18" rx="4" />
      <rect className="f-ice-soft s-ice" x="132" y="58" width="62" height="18" rx="4" />
      <rect className="f-acc-soft s-acc" x="40" y="88" width="48" height="18" rx="4" />
      <text className="t-acc" x="58" y="20">PERSON</text>
      <text className="t-ice" x="132" y="92">LOCATION</text>
      <text className="t-acc" x="40" y="124">DATE</text>
    </>
  ),
  tracking: (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect className="s-line f-panel" x={22 + i * 70} y={34 + i * 6} width="64" height="76" rx="4" />
          <circle className="f-ice" cx={44 + i * 76} cy={74 + i * 2} r="7" />
          <rect className="s-acc" x={34 + i * 76} y={62 + i * 2} width="20" height="26" rx="2" />
        </g>
      ))}
      <path className="s-acc dash" d="M44 120c40 12 100 12 152 0" />
      <text className="t-acc" x="70" y="140">ID 07 · frames 1–3</text>
    </>
  ),
};

export function ServiceArt({ name }: { name: Illustration }) {
  return (
    <svg className="service-art" viewBox="0 0 240 150" aria-hidden="true" focusable="false">
      {art[name]}
    </svg>
  );
}
