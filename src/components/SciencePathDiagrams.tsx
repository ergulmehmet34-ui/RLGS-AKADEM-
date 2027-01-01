import React from 'react';

interface SciencePathDiagramProps {
  stopId: number;
  mode: 'explore' | 'color';
  paintedParts?: Record<string, string>;
  onPaintPart?: (partKey: string) => void;
  showLabels?: boolean;
  onSelectLabel?: (id: number) => void;
}

function getFill(
  mode: 'explore' | 'color',
  partKey: string,
  defaultColor: string,
  paintedParts?: Record<string, string>
): string {
  if (mode === 'explore') return defaultColor;
  return paintedParts?.[partKey] ?? '#ffffff';
}

function Callout({
  x,
  y,
  tx,
  ty,
  num,
  show,
  color = '#1e293b',
  onClick,
}: {
  x: number;
  y: number;
  tx: number;
  ty: number;
  num: number;
  show?: boolean;
  color?: string;
  onClick?: () => void;
}) {
  if (!show) return null;
  return (
    <g
      onClick={(e) => {
        if (!onClick) return;
        e.stopPropagation();
        onClick();
      }}
      className={onClick ? 'cursor-pointer' : undefined}
    >
      <line x1={x} y1={y} x2={tx} y2={ty} stroke={color} strokeWidth={1.8} />
      <circle cx={tx} cy={ty} r={3.2} fill={color} />
      <circle cx={x} cy={y} r={12} fill={color} />
      <text
        x={x}
        y={y + 4}
        textAnchor="middle"
        fontSize={11}
        fontWeight={800}
        fill="#ffffff"
      >
        {num}
      </text>
    </g>
  );
}

export default function SciencePathDiagram({
  stopId,
  mode,
  paintedParts = {},
  onPaintPart,
  showLabels = false,
  onSelectLabel,
}: SciencePathDiagramProps) {
  const isColor = mode === 'color';
  const stroke = '#0f2d59';

  const paintProps = (key: string) =>
    isColor && onPaintPart
      ? {
          onClick: () => onPaintPart(key),
          style: { cursor: 'pointer' } as React.CSSProperties,
        }
      : {};

  const renderSvgContent = () => {
    switch (stopId) {
      case 1: {
        // Seasons orbit diagram
        const sunFill = getFill(mode, 'sun', '#facc15', paintedParts);
        const earthFill = getFill(mode, 'earth', '#3b82f6', paintedParts);
        const orbitStroke =
          mode === 'explore' ? '#1e293b' : paintedParts['orbit'] ?? '#334155';
        const landFill = mode === 'explore' ? '#4ade80' : '#f1f5f9';
        const earthCoords = [
          { cx: 250, cy: 52, label: '21 Mart', lx: 318, ly: 52 },
          { cx: 405, cy: 145, label: '21 Aralık', lx: 410, ly: 196 },
          { cx: 250, cy: 238, label: '23 Eylül', lx: 320, ly: 245 },
          { cx: 95, cy: 145, label: '21 Haziran', lx: 85, ly: 196 },
        ];
        return (
          <>
            <ellipse
              cx={250}
              cy={145}
              rx={155}
              ry={92}
              fill="none"
              stroke={orbitStroke}
              strokeWidth={mode === 'color' && paintedParts['orbit'] ? 4.5 : 2.5}
              strokeDasharray="7 6"
              {...paintProps('orbit')}
            />
            <ellipse
              cx={250}
              cy={145}
              rx={155}
              ry={92}
              fill="none"
              stroke="transparent"
              strokeWidth={18}
              {...paintProps('orbit')}
            />
            {/* Sun */}
            <g {...paintProps('sun')}>
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const x1 = 250 + Math.cos(rad) * 34;
                const y1 = 145 + Math.sin(rad) * 34;
                const x2 = 250 + Math.cos(rad) * 46;
                const y2 = 145 + Math.sin(rad) * 46;
                return (
                  <line
                    key={deg}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={sunFill === '#ffffff' ? stroke : '#f59e0b'}
                    strokeWidth={4}
                    strokeLinecap="round"
                  />
                );
              })}
              <circle
                cx={250}
                cy={145}
                r={26}
                fill={sunFill}
                stroke={stroke}
                strokeWidth={2.5}
              />
            </g>
            {/* 4 Earths */}
            {earthCoords.map((e) => (
              <g key={e.label} {...paintProps('earth')}>
                <line
                  x1={e.cx - 10}
                  y1={e.cy + 30}
                  x2={e.cx + 10}
                  y2={e.cy - 30}
                  stroke={stroke}
                  strokeWidth={2}
                />
                <circle
                  cx={e.cx}
                  cy={e.cy}
                  r={22}
                  fill={earthFill}
                  stroke={stroke}
                  strokeWidth={2.2}
                />
                <path
                  d={`M ${e.cx - 11} ${e.cy - 6} q 8 -6 10 4 q 4 8 -6 11 z`}
                  fill={landFill}
                  stroke={stroke}
                  strokeWidth={1.1}
                />
                <line
                  x1={e.cx - 21}
                  y1={e.cy - 5}
                  x2={e.cx + 21}
                  y2={e.cy + 5}
                  stroke="#ef4444"
                  strokeWidth={1.6}
                  strokeDasharray="3 2"
                />
                <text
                  x={e.lx}
                  y={e.ly}
                  textAnchor="middle"
                  fontSize={12}
                  fontWeight={700}
                  fill={stroke}
                >
                  {e.label}
                </text>
              </g>
            ))}
            <Callout x={198} y={88} tx={236} ty={130} num={1} show={showLabels} onClick={() => onSelectLabel?.(1)} />
            <Callout x={34} y={120} tx={78} ty={138} num={2} show={showLabels} onClick={() => onSelectLabel?.(2)} />
            <Callout x={64} y={96} tx={102} ty={118} num={3} show={showLabels} onClick={() => onSelectLabel?.(3)} />
            <Callout x={392} y={76} tx={354} ty={86} num={4} show={showLabels} onClick={() => onSelectLabel?.(4)} />
            <Callout x={464} y={118} tx={417} ty={146} num={5} show={showLabels} onClick={() => onSelectLabel?.(5)} />
          </>
        );
      }

      case 2: {
        // DNA double ladder
        const phFill = getFill(mode, 'phosphate', '#facc15', paintedParts);
        const sgFill = getFill(mode, 'sugar', '#38bdf8', paintedParts);
        const baseFill = (col: string) => getFill(mode, 'bases', col, paintedParts);
        const rows = [
          { y: 55, l: 'A', r: 'T', lc: '#f87171', rc: '#4ade80' },
          { y: 112, l: 'G', r: 'C', lc: '#c084fc', rc: '#fb923c' },
          { y: 169, l: 'T', r: 'A', lc: '#4ade80', rc: '#f87171' },
          { y: 226, l: 'C', r: 'G', lc: '#fb923c', rc: '#c084fc' },
        ];
        return (
          <>
            {/* Nucleotide highlight box on bottom left */}
            <rect
              x={116}
              y={189}
              width={136}
              height={66}
              rx={10}
              fill="none"
              stroke="#e11d48"
              strokeWidth={2}
              strokeDasharray="6 4"
            />
            {rows.map((row, idx) => (
              <g key={row.y}>
                {/* backbone vertical lines */}
                {idx < rows.length - 1 && (
                  <>
                    <line x1={145} y1={row.y + 18} x2={145} y2={row.y + 44} stroke={stroke} strokeWidth={2.5} />
                    <line x1={355} y1={row.y + 18} x2={355} y2={row.y + 44} stroke={stroke} strokeWidth={2.5} />
                  </>
                )}
                {/* horizontal connector lines */}
                <line x1={165} y1={row.y} x2={182} y2={row.y} stroke={stroke} strokeWidth={2.2} />
                <line x1={318} y1={row.y} x2={335} y2={row.y} stroke={stroke} strokeWidth={2.2} />
                {/* hydrogen bond dashes */}
                <line x1={234} y1={row.y - 5} x2={266} y2={row.y - 5} stroke="#e11d48" strokeWidth={2} strokeDasharray="4 3" />
                <line x1={234} y1={row.y + 5} x2={266} y2={row.y + 5} stroke="#e11d48" strokeWidth={2} strokeDasharray="4 3" />
                {/* Left Phosphate */}
                <circle cx={145} cy={row.y - 24} r={11} fill={phFill} stroke={stroke} strokeWidth={2} {...paintProps('phosphate')} />
                <text x={145} y={row.y - 20} textAnchor="middle" fontSize={10} fontWeight={700} fill={stroke}>P</text>
                {/* Left Sugar Pentagon */}
                <polygon
                  points={`145,${row.y - 16} 164,${row.y - 4} 157,${row.y + 16} 133,${row.y + 16} 126,${row.y - 4}`}
                  fill={sgFill}
                  stroke={stroke}
                  strokeWidth={2}
                  {...paintProps('sugar')}
                />
                {/* Right Sugar Pentagon */}
                <polygon
                  points={`355,${row.y - 16} 374,${row.y - 4} 367,${row.y + 16} 343,${row.y + 16} 336,${row.y - 4}`}
                  fill={sgFill}
                  stroke={stroke}
                  strokeWidth={2}
                  {...paintProps('sugar')}
                />
                {/* Right Phosphate */}
                <circle cx={355} cy={row.y + 26} r={11} fill={phFill} stroke={stroke} strokeWidth={2} {...paintProps('phosphate')} />
                <text x={355} y={row.y + 30} textAnchor="middle" fontSize={10} fontWeight={700} fill={stroke}>P</text>
                {/* Bases */}
                <rect x={182} y={row.y - 15} width={54} height={30} rx={5} fill={baseFill(row.lc)} stroke={stroke} strokeWidth={2} {...paintProps('bases')} />
                <text x={209} y={row.y + 5} textAnchor="middle" fontSize={13} fontWeight={800} fill={stroke}>{row.l}</text>
                <rect x={264} y={row.y - 15} width={54} height={30} rx={5} fill={baseFill(row.rc)} stroke={stroke} strokeWidth={2} {...paintProps('bases')} />
                <text x={291} y={row.y + 5} textAnchor="middle" fontSize={13} fontWeight={800} fill={stroke}>{row.r}</text>
              </g>
            ))}
            <Callout x={72} y={32} tx={134} ty={31} num={1} show={showLabels} color="#be123c" onClick={() => onSelectLabel?.(1)} />
            <Callout x={64} y={112} tx={126} ty={112} num={2} show={showLabels} color="#be123c" onClick={() => onSelectLabel?.(2)} />
            <Callout x={64} y={226} tx={116} ty={226} num={3} show={showLabels} color="#be123c" onClick={() => onSelectLabel?.(3)} />
            <Callout x={436} y={102} tx={256} ty={107} num={4} show={showLabels} color="#be123c" onClick={() => onSelectLabel?.(4)} />
            <Callout x={436} y={169} tx={312} ty={169} num={5} show={showLabels} color="#be123c" onClick={() => onSelectLabel?.(5)} />
          </>
        );
      }

      case 3: {
        // Punnett square Aa x Aa
        const aBig = getFill(mode, 'geneA', '#ef4444', paintedParts);
        const aSmall = getFill(mode, 'genea', '#3b82f6', paintedParts);
        const boxFill = (col: string) => getFill(mode, 'boxes', col, paintedParts);
        const cells = [
          { x: 185, y: 102, g1: 'A', g2: 'A', c1: aBig, c2: aBig, bg: '#ffedd5', hair: '#451a03' },
          { x: 280, y: 102, g1: 'A', g2: 'a', c1: aBig, c2: aSmall, bg: '#fef3c7', hair: '#451a03' },
          { x: 185, y: 186, g1: 'A', g2: 'a', c1: aBig, c2: aSmall, bg: '#fef3c7', hair: '#451a03' },
          { x: 280, y: 186, g1: 'a', g2: 'a', c1: aSmall, c2: aSmall, bg: '#e0f2fe', hair: '#facc15' },
        ];
        return (
          <>
            {/* Mother */}
            <circle cx={268} cy={30} r={19} fill="#fed7aa" stroke={stroke} strokeWidth={2} />
            <circle cx={262} cy={28} r={2} fill={stroke} />
            <circle cx={274} cy={28} r={2} fill={stroke} />
            <path d="M 261 36 q 7 5 14 0" fill="none" stroke={stroke} strokeWidth={1.6} />
            <text x={300} y={26} fontSize={12} fontWeight={800} fill={stroke}>Anne: Aa</text>
            <text x={300} y={40} fontSize={10} fill="#475569">koyu saçlı</text>
            <line x1={262} y1={49} x2={228} y2={76} stroke={stroke} strokeWidth={1.5} />
            <line x1={274} y1={49} x2={323} y2={76} stroke={stroke} strokeWidth={1.5} />
            <circle cx={228} cy={78} r={14} fill={aBig} stroke={stroke} strokeWidth={2} {...paintProps('geneA')} />
            <text x={228} y={83} textAnchor="middle" fontSize={13} fontWeight={800} fill={mode === 'explore' ? '#fff' : stroke}>A</text>
            <circle cx={323} cy={78} r={14} fill={aSmall} stroke={stroke} strokeWidth={2} {...paintProps('genea')} />
            <text x={323} y={83} textAnchor="middle" fontSize={13} fontWeight={800} fill={mode === 'explore' ? '#fff' : stroke}>a</text>

            {/* Father */}
            <circle cx={102} cy={176} r={19} fill="#fed7aa" stroke={stroke} strokeWidth={2} />
            <circle cx={96} cy={174} r={2} fill={stroke} />
            <circle cx={108} cy={174} r={2} fill={stroke} />
            <path d="M 95 182 q 7 5 14 0" fill="none" stroke={stroke} strokeWidth={1.6} />
            <text x={102} y={211} textAnchor="middle" fontSize={12} fontWeight={800} fill={stroke}>Baba: Aa</text>
            <text x={102} y={224} textAnchor="middle" fontSize={10} fill="#475569">koyu saçlı</text>
            <line x1={121} y1={170} x2={155} y2={140} stroke={stroke} strokeWidth={1.5} />
            <line x1={121} y1={182} x2={155} y2={224} stroke={stroke} strokeWidth={1.5} />
            <circle cx={155} cy={140} r={14} fill={aBig} stroke={stroke} strokeWidth={2} {...paintProps('geneA')} />
            <text x={155} y={145} textAnchor="middle" fontSize={13} fontWeight={800} fill={mode === 'explore' ? '#fff' : stroke}>A</text>
            <circle cx={155} cy={224} r={14} fill={aSmall} stroke={stroke} strokeWidth={2} {...paintProps('genea')} />
            <text x={155} y={229} textAnchor="middle" fontSize={13} fontWeight={800} fill={mode === 'explore' ? '#fff' : stroke}>a</text>

            {/* 4 Offspring Boxes */}
            {cells.map((c, idx) => (
              <g key={idx}>
                <rect x={c.x} y={c.y} width={88} height={77} rx={8} fill={boxFill(c.bg)} stroke={stroke} strokeWidth={2.2} {...paintProps('boxes')} />
                <circle cx={c.x + 44} cy={c.y + 27} r={16} fill="#fed7aa" stroke={stroke} strokeWidth={1.8} />
                <path d={`M ${c.x + 30} ${c.y + 21} q 14 -16 28 0`} fill={mode === 'explore' ? c.hair : '#e2e8f0'} stroke={stroke} strokeWidth={1.2} />
                <circle cx={c.x + 39} cy={c.y + 27} r={1.8} fill={stroke} />
                <circle cx={c.x + 49} cy={c.y + 27} r={1.8} fill={stroke} />
                <path d={`M ${c.x + 39} ${c.y + 33} q 5 4 10 0`} fill="none" stroke={stroke} strokeWidth={1.4} />
                <circle cx={c.x + 32} cy={c.y + 59} r={11} fill={c.c1} stroke={stroke} strokeWidth={1.8} {...paintProps(c.g1 === 'A' ? 'geneA' : 'genea')} />
                <text x={c.x + 32} y={c.y + 63} textAnchor="middle" fontSize={11} fontWeight={800} fill={mode === 'explore' ? '#fff' : stroke}>{c.g1}</text>
                <circle cx={c.x + 56} cy={c.y + 59} r={11} fill={c.c2} stroke={stroke} strokeWidth={1.8} {...paintProps(c.g2 === 'A' ? 'geneA' : 'genea')} />
                <text x={c.x + 56} y={c.y + 63} textAnchor="middle" fontSize={11} fontWeight={800} fill={mode === 'explore' ? '#fff' : stroke}>{c.g2}</text>
              </g>
            ))}
            <Callout x={410} y={24} tx={355} ty={24} num={1} show={showLabels} color="#c2410c" onClick={() => onSelectLabel?.(1)} />
            <Callout x={34} y={176} tx={83} ty={176} num={2} show={showLabels} color="#c2410c" onClick={() => onSelectLabel?.(2)} />
            <Callout x={420} y={78} tx={338} ty={78} num={3} show={showLabels} color="#c2410c" onClick={() => onSelectLabel?.(3)} />
            <Callout x={420} y={224} tx={369} ty={224} num={4} show={showLabels} color="#c2410c" onClick={() => onSelectLabel?.(4)} />
          </>
        );
      }

      case 4: {
        // Hydraulic lift (Pascal)
        const liqFill = getFill(mode, 'liquid', '#38bdf8', paintedParts);
        const pisFill = getFill(mode, 'pistons', '#94a3b8', paintedParts);
        const arrFill = getFill(mode, 'arrows', '#ef4444', paintedParts);
        return (
          <>
            {/* Base */}
            <rect x={84} y={248} width={332} height={14} rx={4} fill={pisFill} stroke={stroke} strokeWidth={2.2} />
            {/* U-tube outer path */}
            <path
              d="M 118 82 L 118 248 L 382 248 L 382 82 L 352 82 L 260 82 L 260 198 L 166 198 L 166 82 Z"
              fill={liqFill}
              stroke={stroke}
              strokeWidth={3}
              {...paintProps('liquid')}
            />
            {/* Mask top empty area above pistons */}
            <rect x={120} y={80} width={44} height={46} fill="#ffffff" />
            <rect x={262} y={80} width={118} height={36} fill="#ffffff" />
            {/* Left piston */}
            <g {...paintProps('pistons')}>
              <rect x={120} y={120} width={44} height={14} fill={pisFill} stroke={stroke} strokeWidth={2.2} />
              <rect x={136} y={90} width={12} height={30} fill={pisFill} stroke={stroke} strokeWidth={2} />
              <rect x={126} y={82} width={32} height={9} rx={2} fill={pisFill} stroke={stroke} strokeWidth={2} />
              {/* Right large piston + platform */}
              <rect x={262} y={114} width={118} height={16} fill={pisFill} stroke={stroke} strokeWidth={2.2} />
              <rect x={312} y={76} width={18} height={38} fill={pisFill} stroke={stroke} strokeWidth={2} />
              <rect x={256} y={66} width={130} height={12} rx={3} fill={pisFill} stroke={stroke} strokeWidth={2.2} />
            </g>
            {/* Car on platform */}
            <g>
              <path d="M 274 66 L 282 48 L 304 34 L 342 34 L 356 48 L 366 52 L 366 66 Z" fill={mode === 'explore' ? '#fbbf24' : '#f1f5f9'} stroke={stroke} strokeWidth={2.2} />
              <circle cx={296} cy={65} r={9} fill="#334155" stroke={stroke} strokeWidth={2} />
              <circle cx={296} cy={65} r={3.5} fill="#ffffff" />
              <circle cx={346} cy={65} r={9} fill="#334155" stroke={stroke} strokeWidth={2} />
              <circle cx={346} cy={65} r={3.5} fill="#ffffff" />
            </g>
            {/* Small downward force arrow */}
            <path
              d="M 134 26 L 150 26 L 150 58 L 158 58 L 142 76 L 126 58 L 134 58 Z"
              fill={arrFill}
              stroke={stroke}
              strokeWidth={2}
              {...paintProps('arrows')}
            />
            {/* Big upward force arrow */}
            <path
              d="M 310 218 L 332 218 L 332 172 L 344 172 L 321 142 L 298 172 L 310 172 Z"
              fill={arrFill}
              stroke={stroke}
              strokeWidth={2}
              {...paintProps('arrows')}
            />
            {/* Water bubbles */}
            <circle cx={190} cy={224} r={3} fill="#ffffff" opacity={0.8} />
            <circle cx={238} cy={232} r={2.5} fill="#ffffff" opacity={0.8} />
            <circle cx={284} cy={208} r={3.5} fill="#ffffff" opacity={0.8} />
            <circle cx={360} cy={226} r={3} fill="#ffffff" opacity={0.8} />
            <Callout x={70} y={127} tx={120} ty={127} num={1} show={showLabels} color="#15803d" onClick={() => onSelectLabel?.(1)} />
            <Callout x={70} y={48} tx={134} ty={48} num={2} show={showLabels} color="#15803d" onClick={() => onSelectLabel?.(2)} />
            <Callout x={70} y={222} tx={138} ty={222} num={3} show={showLabels} color="#15803d" onClick={() => onSelectLabel?.(3)} />
            <Callout x={432} y={122} tx={380} ty={122} num={4} show={showLabels} color="#15803d" onClick={() => onSelectLabel?.(4)} />
            <Callout x={432} y={182} tx={332} ty={182} num={5} show={showLabels} color="#15803d" onClick={() => onSelectLabel?.(5)} />
          </>
        );
      }

      case 5: {
        // Periodic Table first 18 elements
        type El = { z: number; sym: string; name: string; col: number; row: number; kind: 'metals' | 'nonmetals' | 'metalloids' | 'noble' };
        const elements: El[] = [
          { z: 1, sym: 'H', name: 'Hidrojen', col: 0, row: 0, kind: 'nonmetals' },
          { z: 2, sym: 'He', name: 'Helyum', col: 7, row: 0, kind: 'noble' },
          { z: 3, sym: 'Li', name: 'Lityum', col: 0, row: 1, kind: 'metals' },
          { z: 4, sym: 'Be', name: 'Berilyum', col: 1, row: 1, kind: 'metals' },
          { z: 5, sym: 'B', name: 'Bor', col: 2, row: 1, kind: 'metalloids' },
          { z: 6, sym: 'C', name: 'Karbon', col: 3, row: 1, kind: 'nonmetals' },
          { z: 7, sym: 'N', name: 'Azot', col: 4, row: 1, kind: 'nonmetals' },
          { z: 8, sym: 'O', name: 'Oksijen', col: 5, row: 1, kind: 'nonmetals' },
          { z: 9, sym: 'F', name: 'Flor', col: 6, row: 1, kind: 'nonmetals' },
          { z: 10, sym: 'Ne', name: 'Neon', col: 7, row: 1, kind: 'noble' },
          { z: 11, sym: 'Na', name: 'Sodyum', col: 0, row: 2, kind: 'metals' },
          { z: 12, sym: 'Mg', name: 'Magnezyum', col: 1, row: 2, kind: 'metals' },
          { z: 13, sym: 'Al', name: 'Alüminyum', col: 2, row: 2, kind: 'metals' },
          { z: 14, sym: 'Si', name: 'Silisyum', col: 3, row: 2, kind: 'metalloids' },
          { z: 15, sym: 'P', name: 'Fosfor', col: 4, row: 2, kind: 'nonmetals' },
          { z: 16, sym: 'S', name: 'Kükürt', col: 5, row: 2, kind: 'nonmetals' },
          { z: 17, sym: 'Cl', name: 'Klor', col: 6, row: 2, kind: 'nonmetals' },
          { z: 18, sym: 'Ar', name: 'Argon', col: 7, row: 2, kind: 'noble' },
        ];
        const defaults = {
          metals: '#cbd5e1',
          nonmetals: '#fde047',
          metalloids: '#4ade80',
          noble: '#c084fc',
        };
        const groups = ['1A', '2A', '3A', '4A', '5A', '6A', '7A', '8A'];
        const x0 = 56;
        const y0 = 60;
        const cw = 48;
        const ch = 60;
        const gap = 4;
        return (
          <>
            {groups.map((g, i) => (
              <text key={g} x={x0 + i * (cw + gap) + cw / 2} y={i === 0 || i === 7 ? 48 : 108} textAnchor="middle" fontSize={10} fontWeight={700} fill="#475569">
                {g}
              </text>
            ))}
            {[1, 2, 3].map((p, r) => (
              <text key={p} x={38} y={y0 + r * (ch + gap) + ch / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#475569">
                {p}
              </text>
            ))}
            {elements.map((el) => {
              const x = x0 + el.col * (cw + gap);
              const y = y0 + el.row * (ch + gap);
              const fill = getFill(mode, el.kind, defaults[el.kind], paintedParts);
              return (
                <g key={el.z} {...paintProps(el.kind)}>
                  <rect x={x} y={y} width={cw} height={ch} rx={5} fill={fill} stroke={stroke} strokeWidth={1.8} />
                  <text x={x + 5} y={y + 13} fontSize={8.5} fontWeight={700} fill={stroke}>{el.z}</text>
                  <text x={x + cw / 2} y={y + 35} textAnchor="middle" fontSize={15} fontWeight={800} fill={stroke}>{el.sym}</text>
                  <text x={x + cw / 2} y={y + 51} textAnchor="middle" fontSize={6.8} fontWeight={600} fill="#334155">{el.name}</text>
                </g>
              );
            })}
            <Callout x={152} y={66} tx={106} ty={78} num={1} show={showLabels} color="#6d28d9" onClick={() => onSelectLabel?.(1)} />
            <Callout x={346} y={66} tx={420} ty={78} num={2} show={showLabels} color="#6d28d9" onClick={() => onSelectLabel?.(2)} />
            <Callout x={24} y={244} tx={62} ty={230} num={3} show={showLabels} color="#6d28d9" onClick={() => onSelectLabel?.(3)} />
            <Callout x={294} y={84} tx={336} ty={124} num={4} show={showLabels} color="#6d28d9" onClick={() => onSelectLabel?.(4)} />
            <Callout x={208} y={84} tx={184} ty={124} num={5} show={showLabels} color="#6d28d9" onClick={() => onSelectLabel?.(5)} />
          </>
        );
      }

      case 6: {
        // pH scale 0-14 and 3 beakers
        const phColors = [
          '#b91c1c', '#dc2626', '#ea580c', '#f59e0b', '#fbbf24', '#eab308', '#a3e635',
          '#22c55e',
          '#10b981', '#06b6d4', '#0284c7', '#2563eb', '#4338ca', '#5b21b6', '#4c1d95',
        ];
        const acidFill = getFill(mode, 'acid', '#fde68a', paintedParts);
        const neutralFill = getFill(mode, 'neutral', '#cffafe', paintedParts);
        const baseFill = getFill(mode, 'base', '#bfdbfe', paintedParts);
        return (
          <>
            <text x={125} y={32} textAnchor="middle" fontSize={11} fontWeight={800} fill="#dc2626">ASİT</text>
            <text x={250} y={32} textAnchor="middle" fontSize={11} fontWeight={800} fill="#15803d">NÖTR</text>
            <text x={375} y={32} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1d4ed8">BAZ</text>
            {Array.from({ length: 15 }, (_, pH) => {
              const partKey = pH < 7 ? 'acid' : pH === 7 ? 'neutral' : 'base';
              const fill = getFill(mode, partKey, phColors[pH], paintedParts);
              return (
                <g key={pH} {...paintProps(partKey)}>
                  <rect x={62 + pH * 25} y={40} width={25} height={30} fill={fill} stroke={stroke} strokeWidth={1.6} />
                  <text
                    x={62 + pH * 25 + 12.5}
                    y={60}
                    textAnchor="middle"
                    fontSize={11}
                    fontWeight={800}
                    fill={mode === 'explore' && (pH <= 2 || pH >= 7) ? '#fff' : stroke}
                  >
                    {pH}
                  </text>
                </g>
              );
            })}
            {/* Dashed arrows */}
            <path d="M 134 114 Q 130 92 124 75" fill="none" stroke={stroke} strokeWidth={1.6} strokeDasharray="4 3" />
            <path d="M 262 114 Q 254 92 250 75" fill="none" stroke={stroke} strokeWidth={1.6} strokeDasharray="4 3" />
            <path d="M 382 114 Q 350 92 325 75" fill="none" stroke={stroke} strokeWidth={1.6} strokeDasharray="4 3" />

            {/* Beaker 1: Limon suyu */}
            <g {...paintProps('acid')}>
              <rect x={92} y={145} width={76} height={82} fill={acidFill} />
              <path d="M 86 118 L 92 126 L 92 227 L 168 227 L 168 118" fill="none" stroke={stroke} strokeWidth={2.5} />
              <rect x={144} y={108} width={10} height={60} fill="#f1f5f9" stroke={stroke} strokeWidth={1.5} />
              <rect x={144} y={145} width={10} height={23} fill={mode === 'explore' ? '#ef4444' : acidFill} stroke={stroke} strokeWidth={1.2} />
              <text x={130} y={248} textAnchor="middle" fontSize={11} fontWeight={700} fill={stroke}>Limon suyu</text>
            </g>
            {/* Beaker 2: Saf su */}
            <g {...paintProps('neutral')}>
              <rect x={216} y={145} width={76} height={82} fill={neutralFill} />
              <path d="M 210 118 L 216 126 L 216 227 L 292 227 L 292 118" fill="none" stroke={stroke} strokeWidth={2.5} />
              <rect x={268} y={108} width={10} height={60} fill="#f1f5f9" stroke={stroke} strokeWidth={1.5} />
              <rect x={268} y={145} width={10} height={23} fill={mode === 'explore' ? '#22c55e' : neutralFill} stroke={stroke} strokeWidth={1.2} />
              <text x={254} y={248} textAnchor="middle" fontSize={11} fontWeight={700} fill={stroke}>Saf su</text>
            </g>
            {/* Beaker 3: Sabunlu su */}
            <g {...paintProps('base')}>
              <rect x={340} y={145} width={76} height={82} fill={baseFill} />
              <path d="M 334 118 L 340 126 L 340 227 L 416 227 L 416 118" fill="none" stroke={stroke} strokeWidth={2.5} />
              <rect x={392} y={108} width={10} height={60} fill="#f1f5f9" stroke={stroke} strokeWidth={1.5} />
              <rect x={392} y={145} width={10} height={23} fill={mode === 'explore' ? '#2563eb' : baseFill} stroke={stroke} strokeWidth={1.2} />
              <text x={378} y={248} textAnchor="middle" fontSize={11} fontWeight={700} fill={stroke}>Sabunlu su</text>
            </g>
            <Callout x={30} y={55} tx={62} ty={55} num={1} show={showLabels} color="#0f766e" onClick={() => onSelectLabel?.(1)} />
            <Callout x={42} y={180} tx={98} ty={186} num={2} show={showLabels} color="#0f766e" onClick={() => onSelectLabel?.(2)} />
            <Callout x={190} y={156} tx={222} ty={186} num={3} show={showLabels} color="#0f766e" onClick={() => onSelectLabel?.(3)} />
            <Callout x={456} y={180} tx={406} ty={186} num={4} show={showLabels} color="#0f766e" onClick={() => onSelectLabel?.(4)} />
          </>
        );
      }

      case 7: {
        // Lever & Fixed pulley
        const fulFill = getFill(mode, 'fulcrum', '#92400e', paintedParts);
        const barFill = getFill(mode, 'bar', '#facc15', paintedParts);
        const loadFill = getFill(mode, 'loads', '#38bdf8', paintedParts);
        const ropeFill = mode === 'explore' ? '#dc2626' : paintedParts['rope'] ?? stroke;
        return (
          <>
            {/* Ground */}
            <line x1={38} y1={244} x2={462} y2={244} stroke={stroke} strokeWidth={2.5} />
            {/* Lever fulcrum */}
            <polygon points="154,244 176,196 198,244" fill={fulFill} stroke={stroke} strokeWidth={2.4} {...paintProps('fulcrum')} />
            {/* Lever beam */}
            <g transform="rotate(-11 176 192)">
              <rect x={58} y={186} width={224} height={11} rx={3} fill={barFill} stroke={stroke} strokeWidth={2.2} {...paintProps('bar')} />
              {/* Rock load */}
              <path d="M 66 186 Q 60 156 84 148 Q 112 142 118 166 Q 124 180 112 186 Z" fill={loadFill} stroke={stroke} strokeWidth={2.2} {...paintProps('loads')} />
            </g>
            {/* Pivot */}
            <circle cx={176} cy={192} r={4.5} fill="#ffffff" stroke={stroke} strokeWidth={2} />
            {/* Lever Force arrow */}
            <path d="M 272 118 L 284 118 L 284 148 L 291 148 L 278 166 L 265 148 L 272 148 Z" fill={mode === 'explore' ? '#ef4444' : '#f1f5f9'} stroke={stroke} strokeWidth={2} />

            {/* Ceiling & fixed pulley */}
            <rect x={320} y={32} width={112} height={9} fill={fulFill} stroke={stroke} strokeWidth={2} {...paintProps('fulcrum')} />
            <rect x={372} y={41} width={8} height={24} fill="#94a3b8" stroke={stroke} strokeWidth={1.8} />
            {/* Rope */}
            <g {...paintProps('rope')}>
              <line x1={352} y1={78} x2={352} y2={192} stroke={ropeFill} strokeWidth={4.5} />
              <line x1={400} y1={78} x2={400} y2={198} stroke={ropeFill} strokeWidth={4.5} />
              <polygon points="392,196 408,196 400,214" fill={ropeFill} />
            </g>
            <circle cx={376} cy={78} r={24} fill="#e2e8f0" stroke={stroke} strokeWidth={2.5} />
            <circle cx={376} cy={78} r={16} fill="#ffffff" stroke={stroke} strokeWidth={2} />
            <circle cx={376} cy={78} r={5} fill="#94a3b8" stroke={stroke} strokeWidth={1.5} />
            {/* Pulley load box */}
            <g {...paintProps('loads')}>
              <rect x={328} y={192} width={48} height={44} fill={loadFill} stroke={stroke} strokeWidth={2.2} />
              <line x1={328} y1={192} x2={376} y2={236} stroke={stroke} strokeWidth={1.5} />
              <line x1={376} y1={192} x2={328} y2={236} stroke={stroke} strokeWidth={1.5} />
            </g>

            <Callout x={228} y={224} tx={186} ty={224} num={1} show={showLabels} color="#a16207" onClick={() => onSelectLabel?.(1)} />
            <Callout x={42} y={120} tx={78} ty={156} num={2} show={showLabels} color="#a16207" onClick={() => onSelectLabel?.(2)} />
            <Callout x={226} y={124} tx={272} ty={134} num={3} show={showLabels} color="#a16207" onClick={() => onSelectLabel?.(3)} />
            <Callout x={156} y={118} tx={206} ty={184} num={4} show={showLabels} color="#a16207" onClick={() => onSelectLabel?.(4)} />
            <Callout x={452} y={76} tx={400} ty={76} num={5} show={showLabels} color="#a16207" onClick={() => onSelectLabel?.(5)} />
            <Callout x={452} y={142} tx={400} ty={142} num={6} show={showLabels} color="#a16207" onClick={() => onSelectLabel?.(6)} />
          </>
        );
      }

      case 8: {
        // Sunflower photosynthesis
        const sunFill = getFill(mode, 'sun', '#facc15', paintedParts);
        const leafFill = getFill(mode, 'leaves', '#4ade80', paintedParts);
        const soilFill = getFill(mode, 'soil', '#a16207', paintedParts);
        return (
          <>
            {/* Soil */}
            <rect x={44} y={190} width={412} height={70} rx={8} fill={soilFill} stroke={stroke} strokeWidth={2.4} {...paintProps('soil')} />
            {/* Roots */}
            <path d="M 250 190 L 246 244 M 250 196 L 222 238 M 250 198 L 278 242 M 250 208 L 204 228 M 250 212 L 296 226" fill="none" stroke={mode === 'explore' ? '#713f12' : stroke} strokeWidth={3.5} strokeLinecap="round" />
            {/* Stem & Leaves */}
            <rect x={244} y={92} width={12} height={100} fill={leafFill} stroke={stroke} strokeWidth={2} {...paintProps('leaves')} />
            <ellipse cx={210} cy={126} rx={34} ry={16} transform="rotate(-18 210 126)" fill={leafFill} stroke={stroke} strokeWidth={2} {...paintProps('leaves')} />
            <ellipse cx={290} cy={126} rx={34} ry={16} transform="rotate(18 290 126)" fill={leafFill} stroke={stroke} strokeWidth={2} {...paintProps('leaves')} />
            <ellipse cx={206} cy={164} rx={36} ry={16} transform="rotate(10 206 164)" fill={leafFill} stroke={stroke} strokeWidth={2} {...paintProps('leaves')} />
            <ellipse cx={294} cy={164} rx={36} ry={16} transform="rotate(-10 294 164)" fill={leafFill} stroke={stroke} strokeWidth={2} {...paintProps('leaves')} />
            {/* Sunflower head */}
            {Array.from({ length: 12 }, (_, i) => {
              const rad = (i * 30 * Math.PI) / 180;
              return (
                <ellipse
                  key={i}
                  cx={250 + Math.cos(rad) * 24}
                  cy={66 + Math.sin(rad) * 24}
                  rx={10}
                  ry={5.5}
                  transform={`rotate(${i * 30} ${250 + Math.cos(rad) * 24} ${66 + Math.sin(rad) * 24})`}
                  fill={mode === 'explore' ? '#facc15' : '#f1f5f9'}
                  stroke={stroke}
                  strokeWidth={1.6}
                />
              );
            })}
            <circle cx={250} cy={66} r={18} fill={mode === 'explore' ? '#92400e' : '#e2e8f0'} stroke={stroke} strokeWidth={2} />
            {/* Sun */}
            <g {...paintProps('sun')}>
              <circle cx={96} cy={56} r={24} fill={sunFill} stroke={stroke} strokeWidth={2.2} />
              <path d="M 122 72 L 160 100" stroke={sunFill === '#ffffff' ? stroke : '#f59e0b'} strokeWidth={6} strokeLinecap="round" />
              <polygon points="154,104 170,108 164,92" fill={sunFill === '#ffffff' ? stroke : '#f59e0b'} />
            </g>
            {/* CO2 arrow */}
            <path d="M 118 140 L 164 140" stroke={mode === 'explore' ? '#64748b' : stroke} strokeWidth={5} strokeLinecap="round" />
            <polygon points="160,132 174,140 160,148" fill={mode === 'explore' ? '#64748b' : stroke} />
            <text x={82} y={136} textAnchor="middle" fontSize={12} fontWeight={800} fill={stroke}>CO₂</text>
            {/* H2O arrow */}
            <path d="M 164 224 L 210 214" stroke={mode === 'explore' ? '#38bdf8' : stroke} strokeWidth={5} strokeLinecap="round" />
            <polygon points="206,207 220,212 208,221" fill={mode === 'explore' ? '#38bdf8' : stroke} />
            <text x={122} y={226} textAnchor="middle" fontSize={12} fontWeight={800} fill={mode === 'explore' ? '#ffffff' : stroke}>H₂O</text>
            {/* O2 arrow */}
            <path d="M 332 126 L 382 106" stroke={mode === 'explore' ? '#38bdf8' : stroke} strokeWidth={5} strokeLinecap="round" />
            <polygon points="376,99 392,102 382,114" fill={mode === 'explore' ? '#38bdf8' : stroke} />
            <text x={414} y={108} textAnchor="middle" fontSize={12} fontWeight={800} fill={stroke}>O₂</text>
            {/* Food arrow */}
            <path d="M 284 176 L 368 176" stroke={mode === 'explore' ? '#f97316' : stroke} strokeWidth={5} strokeLinecap="round" />
            <polygon points="364,168 378,176 364,184" fill={mode === 'explore' ? '#f97316' : stroke} />
            <text x={412} y={180} textAnchor="middle" fontSize={12} fontWeight={800} fill={stroke}>Besin</text>

            <Callout x={144} y={40} tx={116} ty={52} num={1} show={showLabels} color="#4d7c0f" onClick={() => onSelectLabel?.(1)} />
            <Callout x={54} y={162} tx={132} ty={142} num={2} show={showLabels} color="#4d7c0f" onClick={() => onSelectLabel?.(2)} />
            <Callout x={170} y={252} tx={186} ty={222} num={3} show={showLabels} color="#4d7c0f" onClick={() => onSelectLabel?.(3)} />
            <Callout x={450} y={84} tx={374} ty={110} num={4} show={showLabels} color="#4d7c0f" onClick={() => onSelectLabel?.(4)} />
            <Callout x={392} y={146} tx={332} ty={174} num={5} show={showLabels} color="#4d7c0f" onClick={() => onSelectLabel?.(5)} />
          </>
        );
      }

      case 9: {
        // Water cycle
        const sunFill = getFill(mode, 'sun', '#facc15', paintedParts);
        const waterFill = getFill(mode, 'water', '#38bdf8', paintedParts);
        const mtnFill = getFill(mode, 'mountain', '#92400e', paintedParts);
        const cloudFill = getFill(mode, 'cloud', '#cbd5e1', paintedParts);
        return (
          <>
            {/* Sky background in explore */}
            {mode === 'explore' && <rect x={30} y={16} width={440} height={240} rx={12} fill="#e0f2fe" />}
            {/* Sun */}
            <circle cx={92} cy={58} r={22} fill={sunFill} stroke={stroke} strokeWidth={2.2} {...paintProps('sun')} />
            {/* Grass & Mountains */}
            <path d="M 226 244 L 312 120 L 392 244 Z" fill={mtnFill} stroke={stroke} strokeWidth={2.2} {...paintProps('mountain')} />
            <path d="M 294 244 L 382 96 L 464 244 Z" fill={mtnFill} stroke={stroke} strokeWidth={2.2} {...paintProps('mountain')} />
            <polygon points="382,96 364,126 376,120 384,128 398,124" fill="#ffffff" stroke={stroke} strokeWidth={1.2} />
            <path d="M 232 244 Q 330 198 468 206 L 468 250 L 232 250 Z" fill={mode === 'explore' ? '#84cc16' : '#f1f5f9'} stroke={stroke} strokeWidth={1.8} />
            {/* River */}
            <path d="M 380 132 Q 396 178 360 202 Q 312 224 234 244" fill="none" stroke={waterFill} strokeWidth={10} strokeLinecap="round" {...paintProps('water')} />
            {/* Sea */}
            <path d="M 32 204 Q 72 190 112 204 Q 152 218 192 204 L 246 250 L 32 250 Z" fill={waterFill} stroke={stroke} strokeWidth={2.2} {...paintProps('water')} />
            {/* Clouds */}
            <g {...paintProps('cloud')}>
              <path d="M 206 78 A 18 18 0 0 1 236 62 A 22 22 0 0 1 278 68 A 16 16 0 0 1 278 96 L 210 96 A 14 14 0 0 1 206 78 Z" fill={mode === 'explore' ? '#ffffff' : cloudFill} stroke={stroke} strokeWidth={2} />
              <path d="M 310 74 A 22 22 0 0 1 350 56 A 26 26 0 0 1 398 64 A 20 20 0 0 1 398 98 L 316 98 A 18 18 0 0 1 310 74 Z" fill={cloudFill} stroke={stroke} strokeWidth={2.2} />
            </g>
            {/* Evaporation arrows */}
            {[86, 126, 166].map((x) => (
              <g key={x}>
                <path d={`M ${x} 186 Q ${x - 8} 166 ${x} 148 Q ${x + 8} 130 ${x} 118`} fill="none" stroke={waterFill === '#ffffff' ? stroke : '#0284c7'} strokeWidth={3} />
                <polygon points={`${x - 6},122 ${x},110 ${x + 6},122`} fill={waterFill === '#ffffff' ? stroke : '#0284c7'} />
              </g>
            ))}
            {/* Raindrops */}
            {[324, 346, 368, 390, 412].map((x) => (
              <path key={x} d={`M ${x} 106 Q ${x - 5} 115 ${x} 119 Q ${x + 5} 115 ${x} 106 Z`} fill={waterFill} stroke={stroke} strokeWidth={1.2} />
            ))}
            <Callout x={144} y={48} tx={108} ty={56} num={1} show={showLabels} color="#1d4ed8" onClick={() => onSelectLabel?.(1)} />
            <Callout x={48} y={144} tx={82} ty={150} num={2} show={showLabels} color="#1d4ed8" onClick={() => onSelectLabel?.(2)} />
            <Callout x={302} y={32} tx={342} ty={64} num={3} show={showLabels} color="#1d4ed8" onClick={() => onSelectLabel?.(3)} />
            <Callout x={274} y={136} tx={324} ty={114} num={4} show={showLabels} color="#1d4ed8" onClick={() => onSelectLabel?.(4)} />
            <Callout x={216} y={178} tx={176} ty={224} num={5} show={showLabels} color="#1d4ed8" onClick={() => onSelectLabel?.(5)} />
          </>
        );
      }

      case 10:
      default: {
        // Hydroelectric dam -> turbine -> generator -> pylon -> house
        const waterFill = getFill(mode, 'water', '#38bdf8', paintedParts);
        const damFill = getFill(mode, 'dam', '#94a3b8', paintedParts);
        const turbFill = getFill(mode, 'turbine', '#ef4444', paintedParts);
        const genFill = getFill(mode, 'generator', '#22c55e', paintedParts);
        return (
          <>
            {/* Ground */}
            <rect x={32} y={208} width={436} height={44} fill={mode === 'explore' ? '#a16207' : '#f1f5f9'} stroke={stroke} strokeWidth={2.2} />
            {/* Reservoir water */}
            <path d="M 32 108 Q 56 98 80 108 Q 104 118 128 108 L 146 108 L 146 208 L 32 208 Z" fill={waterFill} stroke={stroke} strokeWidth={2.2} {...paintProps('water')} />
            {/* Dam wall */}
            <polygon points="146,74 176,74 202,208 146,208" fill={damFill} stroke={stroke} strokeWidth={2.4} {...paintProps('dam')} />
            {/* Penstock pipe */}
            <polygon points="146,144 232,190 226,202 146,158" fill={waterFill} stroke={stroke} strokeWidth={2} {...paintProps('water')} />
            {/* Turbine wheel */}
            <g {...paintProps('turbine')}>
              <circle cx={246} cy={196} r={24} fill="#e2e8f0" stroke={stroke} strokeWidth={2.2} />
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <ellipse
                  key={deg}
                  cx={246}
                  cy={196}
                  rx={18}
                  ry={5.5}
                  transform={`rotate(${deg} 246 196)`}
                  fill={turbFill}
                  stroke={stroke}
                  strokeWidth={1.4}
                />
              ))}
              <circle cx={246} cy={196} r={6} fill="#94a3b8" stroke={stroke} strokeWidth={1.8} />
            </g>
            {/* Shaft */}
            <rect x={270} y={190} width={18} height={10} fill="#94a3b8" stroke={stroke} strokeWidth={1.8} />
            {/* Generator */}
            <g {...paintProps('generator')}>
              <rect x={288} y={160} width={54} height={48} rx={6} fill={genFill} stroke={stroke} strokeWidth={2.2} />
              {[300, 310, 320, 330].map((x) => (
                <line key={x} x1={x} y1={170} x2={x} y2={198} stroke={stroke} strokeWidth={1.8} />
              ))}
              <rect x={282} y={202} width={66} height={8} fill="#94a3b8" stroke={stroke} strokeWidth={1.8} />
            </g>
            {/* Transmission pylon */}
            <path d="M 358 208 L 374 96 L 390 208 M 362 178 L 386 178 M 366 150 L 382 150 M 354 118 L 394 118 M 362 178 L 382 150 M 386 178 L 366 150" fill="none" stroke={stroke} strokeWidth={1.8} />
            {/* Power lines */}
            <path d="M 315 160 Q 332 122 356 118 M 392 118 Q 410 132 424 162" fill="none" stroke={mode === 'explore' ? '#dc2626' : stroke} strokeWidth={2} />
            {/* House */}
            <rect x={410} y={170} width={44} height={38} fill={mode === 'explore' ? '#fde68a' : '#f1f5f9'} stroke={stroke} strokeWidth={2} />
            <polygon points="404,170 432,144 460,170" fill={mode === 'explore' ? '#dc2626' : '#e2e8f0'} stroke={stroke} strokeWidth={2} />
            <rect x={427} y={188} width={10} height={20} fill="#78350f" stroke={stroke} strokeWidth={1.5} />

            <Callout x={50} y={76} tx={92} ty={132} num={1} show={showLabels} color="#991b1b" onClick={() => onSelectLabel?.(1)} />
            <Callout x={236} y={50} tx={168} ty={92} num={2} show={showLabels} color="#991b1b" onClick={() => onSelectLabel?.(2)} />
            <Callout x={246} y={138} tx={246} ty={172} num={3} show={showLabels} color="#991b1b" onClick={() => onSelectLabel?.(3)} />
            <Callout x={274} y={244} tx={308} ty={200} num={4} show={showLabels} color="#991b1b" onClick={() => onSelectLabel?.(4)} />
            <Callout x={312} y={108} tx={342} ty={126} num={5} show={showLabels} color="#991b1b" onClick={() => onSelectLabel?.(5)} />
          </>
        );
      }
    }
  };

  return (
    <div className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-50">
      <svg
        viewBox="0 0 500 268"
        className="h-auto w-full select-none"
        role="img"
        aria-label={`Durak ${stopId} diyagramı`}
      >
        {renderSvgContent()}
      </svg>
    </div>
  );
}
