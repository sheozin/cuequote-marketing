// Blog cover: a stage seen from the back of the room. Drawn in code, so it is
// sharp on every screen and adds no image download. Approved by the owner 6 Dec 2026.

const W = 1440;
const TRUSS_TOP = 8;
const TRUSS_H = 22;
// [lamp x, where its beam lands, green or white]
const LAMPS: [number, number, "green" | "white"][] = [
  [170, 430, "green"], [370, 560, "white"], [570, 640, "green"],
  [870, 800, "green"], [1070, 880, "white"], [1270, 1010, "green"],
];
const n = (v: number) => Math.round(v * 10) / 10;

const braces = Array.from({ length: Math.ceil(W / TRUSS_H) }, (_, i) => {
  const x = i * TRUSS_H;
  return `M${x} ${TRUSS_TOP + TRUSS_H}L${x + TRUSS_H / 2} ${TRUSS_TOP}L${x + TRUSS_H} ${TRUSS_TOP + TRUSS_H}`;
}).join("");

const lamps = LAMPS.map(([x, land, color]) => {
  const a = Math.atan((land - x) / 420);
  const lensX = x + 28 * Math.sin(a), lensY = 36 + 28 * Math.cos(a);
  const u = 9 * Math.cos(a), v = 9 * Math.sin(a);
  return {
    x, color, tilt: n((-a * 180) / Math.PI),
    beam: `${n(lensX - u)},${n(lensY + v)} ${n(lensX + u)},${n(lensY - v)} ${land + 130},470 ${land - 130},470`,
  };
});

// Two rows of heads. A small seeded generator keeps them uneven but identical
// on every render.
let seed = 7;
const jitter = (by: number) => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5) * by;
const rows = ([[432, 15, "#0b2240"], [458, 20, "#050f20"]] as const).map(([y, r, fill]) => {
  let d = "";
  for (let x = -10; x < W + 20; x += r * 3.1) {
    const cx = n(x + jitter(9)), cy = n(y + jitter(10)), h = n(r * 0.72), s = n(r * 1.35);
    d += `M${n(cx - h)} ${cy}a${h} ${h} 0 1 0 ${n(2 * h)} 0a${h} ${h} 0 1 0 ${n(-2 * h)} 0`;
    d += `M${n(cx - s)} 520V${n(cy + r * 1.7)}q0 ${-r} ${s} ${-r}t${s} ${r}V520z`;
  }
  return { d, fill };
});

export function BlogCover({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="blog-cover">
      <svg viewBox={`0 0 ${W} 480`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="beam-green" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#34d399" stopOpacity=".62" /><stop offset="1" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="beam-white" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#dbeafe" stopOpacity=".42" /><stop offset="1" stopColor="#dbeafe" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`M0 ${TRUSS_TOP}H${W}M0 ${TRUSS_TOP + TRUSS_H}H${W}${braces}`} stroke="#3b5a80" strokeWidth="2" fill="none" />
        {lamps.map((l) => <polygon key={l.x} points={l.beam} fill={`url(#beam-${l.color})`} style={{ mixBlendMode: "screen" }} />)}
        {lamps.map((l) => (
          <g key={l.x} transform={`translate(${l.x} 36)`}>
            <rect x="-13" y="-4" width="26" height="8" rx="2" fill="#5b7ba3" />
            <g transform={`rotate(${l.tilt})`}>
              <rect x="-10" y="4" width="20" height="24" rx="5" fill="#8aa6c8" />
              <ellipse cy="28" rx="9" ry="3.5" fill={l.color === "green" ? "#6ee7b7" : "#fff"} />
            </g>
          </g>
        ))}
        {rows.map((r) => <path key={r.fill} d={r.d} fill={r.fill} />)}
      </svg>
      <div className="blog-cover-text">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <style>{`
        .blog-cover { position: relative; overflow: hidden; display: flex; justify-content: center; min-height: 480px; background: linear-gradient(#08172E, #0f2d50); }
        .blog-cover svg { position: absolute; inset: 0; width: 100%; height: 100%; }
        .blog-cover-text { position: relative; text-align: center; padding: 124px 24px 120px; }
        .blog-cover h1 { font-family: var(--font-dm-sans); font-weight: 800; font-size: clamp(34px, 4.4vw, 56px); line-height: 1.1; letter-spacing: -1.5px; color: #fff; max-width: 680px; margin: 0 auto 16px; text-wrap: balance; }
        .blog-cover p { font-size: 18px; line-height: 1.6; color: #d6e2f0; max-width: 540px; margin: 0 auto; text-wrap: pretty; }
        [dir="rtl"] .blog-cover h1 { letter-spacing: 0; line-height: 1.3; }
        @media (max-width: 768px) {
          .blog-cover { min-height: 430px; }
          .blog-cover-text { padding: 100px 20px 110px; }
          .blog-cover p { font-size: 16px; }
        }
      `}</style>
    </header>
  );
}
