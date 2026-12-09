import type { Content } from "@/content";

/**
 * 12-step rice cycle wheel drawn in SVG so the labels stay real, translatable text.
 * Segment 1 starts at the top and the steps run clockwise.
 */
export function CycleWheel({ t }: { t: Content["cycle"] }) {
  const C = 350;
  const rOut = 330;
  const rIn = 175;
  const n = t.steps.length;
  const gap = 1.6; // degrees between segments
  const rad = (deg: number) => ((deg - 90) * Math.PI) / 180;
  const pt = (r: number, deg: number) => [C + r * Math.cos(rad(deg)), C + r * Math.sin(rad(deg))] as const;

  const segment = (i: number) => {
    const a0 = (i * 360) / n + gap / 2;
    const a1 = ((i + 1) * 360) / n - gap / 2;
    const [x0, y0] = pt(rOut, a0);
    const [x1, y1] = pt(rOut, a1);
    const [x2, y2] = pt(rIn, a1);
    const [x3, y3] = pt(rIn, a0);
    return `M${x0},${y0} A${rOut},${rOut} 0 0 1 ${x1},${y1} L${x2},${y2} A${rIn},${rIn} 0 0 0 ${x3},${y3} Z`;
  };

  return (
    <figure className="mx-auto w-full max-w-[720px]">
      <svg viewBox="0 0 700 700" role="img" aria-labelledby="cycle-title cycle-desc" className="h-auto w-full overflow-visible">
        <title id="cycle-title">{t.centerTitle}</title>
        <desc id="cycle-desc">{t.steps.map((s, i) => `${i + 1}. ${s}`).join(", ")}</desc>
        <defs>
          <path id="cycle-arc" d={`M${pt(rOut + 22, -52).join(",")} A${rOut + 22},${rOut + 22} 0 0 1 ${pt(rOut + 22, -4).join(",")}`} />
        </defs>
        <circle cx={C} cy={C} r={rOut + 14} fill="#bfe6fa" opacity="0.55" />
        {t.steps.map((_, i) => (
          <path
            key={i}
            d={segment(i)}
            className={`transition-[fill] duration-(--m-out) hover:fill-[#bfe0a8] ${i % 3 === 2 ? "fill-white" : "fill-[#d6eec5]"}`}
            stroke="#ffffff"
            strokeWidth="3"
          />
        ))}
        <circle cx={C} cy={C} r={rIn - 14} fill="#ffffff" />
        <text className="fill-navy text-[13px] font-semibold uppercase tracking-[0.12em]" fontSize="22">
          <textPath href="#cycle-arc">{t.start} →</textPath>
        </text>
        {t.steps.map((step, i) => {
          const mid = ((i + 0.5) * 360) / n;
          // label above icon, both centred in the segment (as in the design)
          const [cx, cy] = pt((rOut + rIn) / 2 + 4, mid);
          return (
            <g key={step} className="pointer-events-none">
              <image href={`/images/cycle-${String(i + 1).padStart(2, "0")}.png`} x={cx - 24} y={cy + 4} width="48" height="44" preserveAspectRatio="xMidYMid meet" />
              <foreignObject x={cx - 64} y={cy - 44} width="128" height="46">
                <p className="flex h-full items-center justify-center text-center text-[15px] leading-tight text-navy">
                  {i + 1}. {step}
                </p>
              </foreignObject>
            </g>
          );
        })}
        <foreignObject x={C - 150} y={C - 80} width="300" height="160">
          <div className="flex h-full flex-col items-center justify-center text-center">
            <p className="text-[26px] font-semibold uppercase leading-tight text-navy">{t.centerTitle}</p>
            <p className="mt-2 text-[17px] leading-snug text-ink">{t.centerText}</p>
          </div>
        </foreignObject>
      </svg>
    </figure>
  );
}
