import type { CSSProperties } from "react";

const segments = [
  { label: "Speech", time: "00:00", color: "#329cf8", bars: 48, seed: 1 },
  { label: "Music", time: "00:11", color: "#9dd1ff", bars: 31, seed: 5 },
  { label: "Noise", time: "00:18", color: "#7f9bb8", bars: 17, seed: 9 },
  { label: "Speech", time: "00:22", color: "#329cf8", bars: 36, seed: 13 },
];

/** Bar height (4–96) from a few layered sines, so the waveform is the same on every render. */
const bar = (i: number, seed: number) => {
  const v = Math.abs(Math.sin(i * 0.37 + seed)) * 0.6 + Math.abs(Math.sin(i * 1.9 + seed * 2)) * 0.4;
  return Math.round(4 + v * v * 92);
};

/** A 30-second recording split into labelled speech, music and noise segments. */
export function AudioAnnotationFigure() {
  return (
    <figure className="audio-anno" role="img" aria-label="A 30-second audio waveform split into segments labelled Speech, Music, Noise and Speech" data-reveal>
      <div aria-hidden="true">
        <div className="audio-anno-top">
          <strong>Audio Annotation</strong>
          <span>00:00 / 00:30</span>
        </div>
        <div className="audio-anno-track">
          {segments.map((s) => (
            <div key={s.time} className="audio-anno-seg" style={{ "--seg": s.color } as CSSProperties}>
              <span className="audio-anno-label">{s.label}</span>
              <svg viewBox={`0 0 ${s.bars * 4} 100`} preserveAspectRatio="none">
                {Array.from({ length: s.bars }, (_, i) => {
                  const h = bar(i, s.seed);
                  return <rect key={i} x={i * 4 + 1} y={50 - h / 2} width="2" height={h} rx="1" />;
                })}
              </svg>
              <span className="audio-anno-time">{s.time}</span>
            </div>
          ))}
        </div>
        <div className="audio-anno-tags">
          Tags:
          {["Speech", "Music", "Noise"].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </figure>
  );
}
