import { QuestionVisual } from '../types/lgs';
import FenUnit1Diagrams from './FenUnit1Diagrams';

interface QuestionVisualBlockProps {
  visual: QuestionVisual;
}

function polarToCart(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcSlice(cx: number, cy: number, r: number, start: number, end: number) {
  if (end - start >= 359.99) {
    return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`;
  }
  const s = polarToCart(cx, cy, r, end);
  const e = polarToCart(cx, cy, r, start);
  const large = end - start <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${s.x} ${s.y} A ${r} ${r} 0 ${large} 0 ${e.x} ${e.y} Z`;
}

function formatNum(n: number): string {
  return String(Math.round(n * 100) / 100).replace('.', ',');
}

export default function QuestionVisualBlock({ visual }: QuestionVisualBlockProps) {
  if (visual.kind === 'science-diagram') {
    return (
      <FenUnit1Diagrams
        diagramId={visual.diagramId}
        title={visual.title}
        note={visual.note}
      />
    );
  }

  if (visual.kind === 'image') {
    const widthClass =
      visual.size === 'compact'
        ? 'max-w-[300px]'
        : visual.size === 'wide'
          ? 'max-w-[540px]'
          : 'max-w-[440px]';
    return (
      <figure className="my-4 rounded-xl border border-slate-200 bg-white p-3 sm:p-4 dark:border-slate-700 dark:bg-white">
        {visual.title && (
          <figcaption className="mb-2 text-xs font-bold text-[#0F2D59]">
            {visual.title}
          </figcaption>
        )}
        <img
          src={visual.src}
          alt={visual.alt}
          loading="lazy"
          className={`mx-auto block h-auto w-full rounded-md object-contain ${widthClass}`}
        />
        {visual.secondarySrc && (
          <img
            src={visual.secondarySrc}
            alt={visual.secondaryAlt ?? visual.alt}
            loading="lazy"
            className="mx-auto mt-3 block h-auto w-full max-w-[460px] rounded-md border-t border-slate-100 pt-3 object-contain"
          />
        )}
        {visual.note && (
          <p className="mt-2 text-center text-[11px] text-slate-600">
            {visual.note}
          </p>
        )}
      </figure>
    );
  }

  if (visual.kind === 'table') {
    return (
      <div className="my-4 overflow-x-auto rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
        {visual.title && (
          <p className="mb-2.5 text-xs font-bold text-[#0F2D59] dark:text-amber-400">{visual.title}</p>
        )}
        <table className="w-full min-w-[340px] border-collapse overflow-hidden rounded-lg bg-white text-left text-xs dark:bg-slate-900">
          <thead>
            <tr className="bg-[#0F2D59] text-white">
              {visual.headers.map((h, i) => (
                <th key={i} className="border border-[#0F2D59]/20 px-3 py-2 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visual.rows.map((row, rIdx) => (
              <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-slate-50 dark:bg-slate-800/70' : 'bg-white dark:bg-slate-900'}>
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`border border-slate-200 px-3 py-2 tabular-nums dark:border-slate-800 ${
                      cIdx === 0 ? 'font-semibold text-slate-900 dark:text-slate-100' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {visual.footnote && (
          <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">{visual.footnote}</p>
        )}
      </div>
    );
  }

  if (visual.kind === 'bar-chart' || visual.kind === 'line-chart') {
    const w = 520;
    const h = 230;
    const pL = 48;
    const pR = 20;
    const pT = 30;
    const pB = 42;
    const iW = w - pL - pR;
    const iH = h - pT - pB;
    const allVals = visual.series.flatMap((s) => s.values);
    const maxV = Math.max(4, Math.ceil(Math.max(...allVals) * 1.15));
    const slotW = iW / Math.max(1, visual.labels.length);
    const yOf = (v: number) => pT + iH - (v / maxV) * iH;

    return (
      <div className="my-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">{visual.title}</p>
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-700 dark:text-slate-300">
            {visual.series.map((s) => (
              <span key={s.name} className="inline-flex items-center gap-1.5 font-medium">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-xs"
                  style={{ backgroundColor: s.color }}
                />
                {s.name}
              </span>
            ))}
          </div>
        </div>
        <svg viewBox={`0 0 ${w} ${h}`} className="mt-2 h-auto w-full max-w-[580px]">
          {[0, 0.25, 0.5, 0.75, 1].map((f) => {
            const tv = Math.round(maxV * f);
            const y = yOf(tv);
            return (
              <g key={f}>
                <line
                  x1={pL}
                  y1={y}
                  x2={w - pR}
                  y2={y}
                  stroke={f === 0 ? '#475569' : '#E2E8F0'}
                  strokeWidth={f === 0 ? '1.5' : '1'}
                />
                <text
                  x={pL - 8}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="#64748B"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {tv}
                </text>
              </g>
            );
          })}
          <text
            x={pL}
            y={14}
            fontSize="10"
            fontWeight="600"
            fill="#64748B"
            fontFamily="DM Sans, sans-serif"
          >
            ({visual.unit})
          </text>

          {visual.kind === 'bar-chart' ? (
            visual.labels.map((lbl, li) => {
              const bw = Math.min(28, (slotW * 0.7) / Math.max(1, visual.series.length));
              const totalBW =
                bw * visual.series.length + Math.max(0, visual.series.length - 1) * 4;
              const sx = pL + li * slotW + (slotW - totalBW) / 2;
              return (
                <g key={lbl}>
                  {visual.series.map((s, si) => {
                    const val = s.values[li] ?? 0;
                    const y = yOf(val);
                    const bh = Math.max(0, pT + iH - y);
                    const x = sx + si * (bw + 4);
                    return (
                      <g key={s.name}>
                        <rect x={x} y={y} width={bw} height={bh} rx="2" fill={s.color} />
                        <text
                          x={x + bw / 2}
                          y={Math.max(pT + 9, y - 5)}
                          textAnchor="middle"
                          fontSize="9.5"
                          fontWeight="700"
                          fill="#0F172A"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {formatNum(val)}
                        </text>
                      </g>
                    );
                  })}
                  <text
                    x={pL + li * slotW + slotW / 2}
                    y={h - 18}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill="#334155"
                    fontFamily="DM Sans, sans-serif"
                  >
                    {lbl}
                  </text>
                </g>
              );
            })
          ) : (
            <g>
              {visual.series.map((s, si) => {
                const pts = visual.labels.map((_, li) => ({
                  x: pL + li * slotW + slotW / 2,
                  y: yOf(s.values[li] ?? 0),
                  v: s.values[li] ?? 0,
                }));
                return (
                  <g key={s.name}>
                    <polyline
                      fill="none"
                      stroke={s.color}
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                      points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
                    />
                    {pts.map((p, idx) => (
                      <g key={idx}>
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r="4.5"
                          fill={s.color}
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                        />
                        <text
                          x={p.x}
                          y={si % 2 === 0 ? p.y - 9 : p.y + 15}
                          textAnchor="middle"
                          fontSize="9.5"
                          fontWeight="700"
                          fill={s.color}
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {formatNum(p.v)}
                        </text>
                      </g>
                    ))}
                  </g>
                );
              })}
              {visual.labels.map((lbl, li) => (
                <text
                  key={lbl}
                  x={pL + li * slotW + slotW / 2}
                  y={h - 18}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  fill="#334155"
                  fontFamily="DM Sans, sans-serif"
                >
                  {lbl}
                </text>
              ))}
            </g>
          )}
        </svg>
        {visual.note && <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">{visual.note}</p>}
      </div>
    );
  }

  if (visual.kind === 'pie-chart') {
    const total = Math.max(1, visual.slices.reduce((a, b) => a + b.value, 0));
    let angle = 0;
    const items = visual.slices.map((sl) => {
      const sweep = (sl.value / total) * 360;
      const start = angle;
      const end = angle + sweep;
      angle = end;
      return { ...sl, start, end };
    });

    return (
      <div className="my-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
        <p className="mb-2 text-xs font-bold text-[#0F2D59] dark:text-amber-400">{visual.title}</p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <svg viewBox="0 0 200 200" className="h-44 w-44 shrink-0">
            {items.map((it) => (
              <path
                key={it.label}
                d={arcSlice(100, 100, 82, it.start, it.end)}
                fill={it.color}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            ))}
          </svg>
          <div className="grid w-full grid-cols-1 gap-1.5 text-xs sm:grid-cols-2">
            {items.map((it) => (
              <div
                key={it.label}
                className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="inline-flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-200">
                  <span
                    className="inline-block h-3 w-3 rounded-xs"
                    style={{ backgroundColor: it.color }}
                  />
                  {it.label}
                </span>
                <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  {it.display ?? `${it.value}`}
                </span>
              </div>
            ))}
          </div>
        </div>
        {visual.note && <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">{visual.note}</p>}
      </div>
    );
  }

  if (visual.kind === 'rect-grid') {
    return (
      <div className="my-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
        <p className="mb-2 text-xs font-bold text-[#0F2D59] dark:text-amber-400">{visual.title}</p>
        <svg
          viewBox={`0 0 ${visual.viewW} ${visual.viewH}`}
          className="h-auto w-full max-w-[540px]"
        >
          {visual.rects.map((r, i) => (
            <g key={i}>
              <rect
                x={r.x}
                y={r.y}
                width={r.w}
                height={r.h}
                rx="4"
                fill={r.fill ?? '#FFFFFF'}
                stroke={r.stroke ?? '#0F2D59'}
                strokeWidth="2"
              />
              <text
                x={r.x + r.w / 2}
                y={r.y + r.h / 2 + (r.sub ? -4 : 4)}
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill="#0F172A"
                fontFamily="DM Sans, sans-serif"
              >
                {r.label}
              </text>
              {r.sub && (
                <text
                  x={r.x + r.w / 2}
                  y={r.y + r.h / 2 + 12}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="600"
                  fill="#0F2D59"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {r.sub}
                </text>
              )}
            </g>
          ))}
          {visual.dimensions?.map((d, i) => (
            <g key={i}>
              <line
                x1={d.x1}
                y1={d.y1}
                x2={d.x2}
                y2={d.y2}
                stroke="#B45309"
                strokeWidth="1.5"
                strokeDasharray="4 2"
              />
              <text
                x={d.tx}
                y={d.ty}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#B45309"
                fontFamily="IBM Plex Mono, monospace"
              >
                {d.text}
              </text>
            </g>
          ))}
        </svg>
        {visual.note && <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">{visual.note}</p>}
      </div>
    );
  }

  if (visual.kind === 'number-line') {
    const span = Math.max(1, visual.max - visual.min);
    const xOf = (v: number) => 40 + ((v - visual.min) / span) * 440;
    return (
      <div className="my-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
        <p className="mb-2 text-xs font-bold text-[#0F2D59] dark:text-amber-400">{visual.title}</p>
        <svg viewBox="0 0 520 82" className="h-auto w-full max-w-[540px]">
          <line x1="25" y1="42" x2="495" y2="42" stroke="#475569" strokeWidth="2.2" />
          <polygon points="495,37 506,42 495,47" fill="#475569" />
          {visual.highlight && (
            <g>
              <line
                x1={xOf(visual.highlight.from)}
                y1="42"
                x2={xOf(visual.highlight.to)}
                y2="42"
                stroke="#0F2D59"
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.28"
              />
              <text
                x={(xOf(visual.highlight.from) + xOf(visual.highlight.to)) / 2}
                y="20"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#0F2D59"
                fontFamily="IBM Plex Mono, monospace"
              >
                {visual.highlight.label}
              </text>
            </g>
          )}
          {visual.ticks.map((t) => {
            const x = xOf(t.val);
            return (
              <g key={`${t.val}-${t.label}`}>
                <line x1={x} y1="34" x2={x} y2="50" stroke={t.color ?? '#0F2D59'} strokeWidth="2.5" />
                <text
                  x={x}
                  y="68"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill={t.color ?? '#0F172A'}
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {t.label}
                </text>
              </g>
            );
          })}
        </svg>
        {visual.note && <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">{visual.note}</p>}
      </div>
    );
  }

  if (visual.kind === 'earth-orbit') {
    const active = new Set(visual.activePositions ?? ['jun', 'sep', 'dec', 'mar']);
    const nodes = [
      { id: 'jun', cx: 90, cy: 105, label: 'Konum I', date: '21 Haziran' },
      { id: 'sep', cx: 260, cy: 36, label: 'Konum II', date: '23 Eylül' },
      { id: 'dec', cx: 430, cy: 105, label: 'Konum III', date: '21 Aralık' },
      { id: 'mar', cx: 260, cy: 174, label: 'Konum IV', date: '21 Mart' },
    ] as const;

    return (
      <div className="my-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
        <p className="mb-2 text-xs font-bold text-[#0F2D59] dark:text-amber-400">{visual.title}</p>
        <svg viewBox="0 0 520 212" className="h-auto w-full max-w-[540px]">
          <ellipse
            cx="260"
            cy="105"
            rx="170"
            ry="69"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />
          <circle cx="260" cy="105" r="24" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
          <text
            x="260"
            y="109"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#FFFFFF"
            fontFamily="DM Sans, sans-serif"
          >
            Güneş
          </text>
          {nodes.map((n) => {
            const isOn = active.has(n.id);
            return (
              <g key={n.id}>
                <circle
                  cx={n.cx}
                  cy={n.cy}
                  r="17"
                  fill={isOn ? '#0F2D59' : '#CBD5E1'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                {/* 23°27' axial tilt line tilted right consistently */}
                <line
                  x1={n.cx - 8}
                  y1={n.cy + 20}
                  x2={n.cx + 8}
                  y2={n.cy - 20}
                  stroke="#DC2626"
                  strokeWidth="2"
                />
                {/* Equator */}
                <line
                  x1={n.cx - 15}
                  y1={n.cy - 5}
                  x2={n.cx + 15}
                  y2={n.cy + 5}
                  stroke="#93C5FD"
                  strokeWidth="1.5"
                />
                <text
                  x={n.cx}
                  y={n.id === 'sep' ? n.cy - 23 : n.cy + 34}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  fill={isOn ? '#0F172A' : '#64748B'}
                  fontFamily="DM Sans, sans-serif"
                >
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>
        {visual.note && <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">{visual.note}</p>}
      </div>
    );
  }

  if (visual.kind === 'dna-strand') {
    const baseColor = (b: string) => {
      if (b === 'A') return '#2563EB';
      if (b === 'T') return '#DC2626';
      if (b === 'G') return '#059669';
      if (b === 'C' || b === 'S') return '#D97706';
      return '#64748B';
    };
    return (
      <div className="my-4 overflow-x-auto rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
        <p className="mb-3 text-xs font-bold text-[#0F2D59] dark:text-amber-400">{visual.title}</p>
        <div className="flex min-w-[340px] flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="w-16 text-[11px] font-semibold text-slate-600 dark:text-slate-400">1. Zincir</span>
            {visual.topStrand.map((b, i) => (
              <div
                key={`t-${i}`}
                className="flex h-9 w-9 items-center justify-center rounded-md font-mono text-sm font-bold text-white"
                style={{ backgroundColor: baseColor(b) }}
              >
                {b}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="w-16 text-[10px] text-slate-400">Bağlar</span>
            {visual.topStrand.map((_, i) => (
              <div
                key={`l-${i}`}
                className="flex h-3 w-9 items-center justify-center font-mono text-xs text-slate-400"
              >
                ║
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="w-16 text-[11px] font-semibold text-slate-600 dark:text-slate-400">2. Zincir</span>
            {visual.bottomStrand.map((b, i) => (
              <div
                key={`b-${i}`}
                className="flex h-9 w-9 items-center justify-center rounded-md border-2 font-mono text-sm font-bold"
                style={{
                  borderColor: baseColor(b),
                  backgroundColor: b === '?' ? '#FFFFFF' : baseColor(b),
                  color: b === '?' ? '#0F2D59' : '#FFFFFF',
                }}
              >
                {b}
              </div>
            ))}
          </div>
        </div>
        {visual.note && <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">{visual.note}</p>}
      </div>
    );
  }

  if (visual.kind === 'card-row') {
    return (
      <div className="my-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
        <p className="mb-3 text-xs font-bold text-[#0F2D59] dark:text-amber-400">{visual.title}</p>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {visual.cards.map((c, idx) => (
            <div
              key={idx}
              className={`rounded-lg border p-3 text-center ${
                c.highlight
                  ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                  : 'border-slate-200 bg-white text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100'
              }`}
            >
              <p
                className={`text-[10.5px] font-semibold ${
                  c.highlight ? 'text-blue-200' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {c.label}
              </p>
              <p className="mt-1 font-mono text-base font-bold tabular-nums">{c.value}</p>
              {c.sub && (
                <p
                  className={`mt-0.5 text-[10.5px] ${
                    c.highlight ? 'text-blue-100' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {c.sub}
                </p>
              )}
            </div>
          ))}
        </div>
        {visual.note && <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">{visual.note}</p>}
      </div>
    );
  }

  if (visual.kind === 'quote-box') {
    return (
      <div className="my-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-slate-950">
        {visual.title && (
          <p className="mb-2 text-xs font-bold text-[#0F2D59] dark:text-amber-400">{visual.title}</p>
        )}
        <blockquote className="whitespace-pre-line text-sm leading-relaxed text-slate-800 italic dark:text-slate-200">
          {visual.text}
        </blockquote>
        {visual.author && (
          <p className="mt-2.5 text-right text-xs font-semibold text-slate-600 dark:text-slate-400">
            — {visual.author}
          </p>
        )}
        {visual.note && <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">{visual.note}</p>}
      </div>
    );
  }

  // chat
  return (
    <div className="my-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
      <p className="mb-3 border-b border-slate-200 pb-2 text-xs font-bold text-[#0F2D59] dark:border-slate-800 dark:text-amber-400">
        {visual.title}
      </p>
      <div className="space-y-2">
        {visual.messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${m.align === 'right' ? 'items-end' : 'items-start'}`}
          >
            <span className="mb-0.5 text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">
              {m.sender}
              {m.time ? ` · ${m.time}` : ''}
            </span>
            <div
              className={`max-w-[85%] rounded-lg border px-3 py-2 text-xs leading-relaxed ${
                m.align === 'right'
                  ? 'border-[#0F2D59]/20 bg-[#0F2D59] text-white'
                  : 'border-slate-200 bg-white text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>
      {visual.note && <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">{visual.note}</p>}
    </div>
  );
}
