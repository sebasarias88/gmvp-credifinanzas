/* Illustrative data, not a real person's score. */
const SERIES = [380, 371, 396, 428, 452, 470, 521, 574, 612, 664, 729, 781];
const W = 480;
const H = 230;
const LOW = 330;
const HIGH = 800;
const xy = (value: number, i: number) => [Math.round((10 + (i / (SERIES.length - 1)) * (W - 24)) * 10) / 10, Math.round((H - ((value - LOW) / (HIGH - LOW)) * (H - 14)) * 10) / 10] as const;
const points = SERIES.map(xy);

const r1 = (n: number) => Math.round(n * 10) / 10;
/** Catmull-Rom spline through every point, as cubic Béziers. */
const line = points.slice(1).reduce((d, p, k) => {
  const a = points[k];
  const before = points[k - 1] ?? a;
  const after = points[k + 2] ?? p;
  return `${d}C${r1(a[0] + (p[0] - before[0]) / 6)} ${r1(a[1] + (p[1] - before[1]) / 6)} ${r1(p[0] - (after[0] - a[0]) / 6)} ${r1(p[1] - (after[1] - a[1]) / 6)} ${p.join(" ")}`;
}, `M${points[0].join(" ")}`);
const end = points[points.length - 1];

/** Twelve-month score curve. The line draws itself once when it scrolls into view. */
export function ScoreChart() {
  return (
    <figure data-reveal className="flex h-full flex-col rounded-[20px] bg-white p-5 sm:p-8">
      <figcaption>
        <h3 className="title-md">Puntaje</h3>
        <p className="mt-1 text-muted">Con asesoría, tu puntaje puede volver a crecer.</p>
      </figcaption>
      <p className="mt-5 flex items-baseline gap-3 font-extrabold leading-none tracking-[-0.04em]">
        <span className="text-3xl text-muted">380</span>
        <span className="text-xl font-semibold tracking-normal text-muted">a</span>
        <span className="text-6xl text-red">781</span>
      </p>
      <svg viewBox={`0 0 ${W} ${H + 12}`} className="mt-4 w-full flex-1" role="img" aria-label="Curva de ejemplo: el puntaje sube de 380 a 781 en doce meses">
        <defs>
          <linearGradient id="score-line" x1="0" x2="1">
            <stop stopColor="#b90a14" />
            <stop offset="0.6" stopColor="#f3262f" />
            <stop offset="1" stopColor="#f5b301" />
          </linearGradient>
          <linearGradient id="score-area" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#f3262f" stopOpacity="0.2" />
            <stop offset="1" stopColor="#f3262f" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.02, 0.35, 0.68, 1].map((g) => (
          <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="#e9dedd" />
        ))}
        <path d={`${line}V${H}H${points[0][0]}Z`} fill="url(#score-area)" className="chart-late" />
        <path d={line} fill="none" stroke="url(#score-line)" strokeWidth="7" strokeLinecap="round" pathLength={1} className="draw" />
        <circle cx={end[0]} cy={end[1]} r="9" fill="#f5b301" stroke="#fff" strokeWidth="4" className="chart-late" />
      </svg>
      <div className="mt-2 flex justify-between text-sm text-muted" aria-hidden>
        <span>Mes 1</span>
        <span>Mes 6</span>
        <span>Mes 12</span>
      </div>
      <p className="mt-3 border-t border-line pt-4 text-sm text-muted">Ejemplo ilustrativo, 12 meses.</p>
    </figure>
  );
}
