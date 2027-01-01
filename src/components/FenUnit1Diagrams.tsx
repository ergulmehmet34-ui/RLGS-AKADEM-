interface FenUnit1DiagramsProps {
  diagramId: string;
  title: string;
  note?: string;
}

export default function FenUnit1Diagrams({
  diagramId,
  title,
  note,
}: FenUnit1DiagramsProps) {
  return (
    <div className="my-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
      <p className="mb-3 text-xs font-bold text-[#047857] dark:text-emerald-400">
        {title}
      </p>

      {diagramId === 'fen1-d1-q1' && (
        <svg viewBox="0 0 520 185" className="mx-auto h-auto w-full max-w-[520px]">
          <rect x="0" y="0" width="520" height="185" rx="10" fill="#EFF6FF" />
          {/* Sun */}
          <circle cx="445" cy="40" r="18" fill="#F59E0B" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const rad = (a * Math.PI) / 180;
            return (
              <line
                key={a}
                x1={445 + 23 * Math.cos(rad)}
                y1={40 + 23 * Math.sin(rad)}
                x2={445 + 31 * Math.cos(rad)}
                y2={40 + 31 * Math.sin(rad)}
                stroke="#F59E0B"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            );
          })}
          {/* Land */}
          <rect x="20" y="132" width="185" height="36" rx="4" fill="#92400E" />
          <text x="112" y="155" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
            KARA
          </text>
          {/* Trees */}
          <g fill="#15803D">
            <rect x="65" y="96" width="6" height="36" fill="#78350F" />
            <circle cx="68" cy="86" r="18" />
            <rect x="115" y="88" width="7" height="44" fill="#78350F" />
            <circle cx="118" cy="76" r="22" />
            <rect x="165" y="100" width="6" height="32" fill="#78350F" />
            <circle cx="168" cy="90" r="16" />
          </g>
          {/* Sea */}
          <rect x="205" y="138" width="295" height="30" rx="4" fill="#0284C7" />
          <text x="352" y="158" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
            DENİZ
          </text>
          {/* Sail / Windsurfer pushed from land to sea */}
          <path d="M 300 138 Q 318 112 315 84 L 298 138 Z" fill="#DC2626" />
          <line x1="295" y1="138" x2="316" y2="138" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <circle cx="290" cy="116" r="5" fill="#1E293B" />
          <path d="M 290 121 L 298 136 M 290 123 L 306 118" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          {/* Wind arrow land -> sea */}
          <line x1="150" y1="62" x2="295" y2="62" stroke="#0F2D59" strokeWidth="3.5" strokeDasharray="7 5" />
          <polygon points="295,55 312,62 295,69" fill="#0F2D59" />
          <text x="225" y="51" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F2D59">
            Rüzgârın yönü (Karadan denize)
          </text>
        </svg>
      )}

      {diagramId === 'fen1-d1-q3' && (
        <svg viewBox="0 0 500 220" className="mx-auto h-auto w-full max-w-[490px]">
          <rect x="0" y="0" width="500" height="220" rx="10" fill="#0F172A" />
          {/* Incoming sun rays from left */}
          {[42, 74, 106, 138, 170].map((y) => (
            <g key={y}>
              <line x1="28" y1={y} x2={y === 138 ? 225 : 210} y2={y} stroke="#FBBF24" strokeWidth="2.5" />
              <polygon
                points={`${(y === 138 ? 225 : 210)},${y - 4.5} ${(y === 138 ? 236 : 221)},${y} ${(y === 138 ? 225 : 210)},${y + 4.5}`}
                fill="#FBBF24"
              />
            </g>
          ))}
          <text x="28" y="24" fontSize="11" fontWeight="700" fill="#FDE68A">
            Güneş Işınları
          </text>
          {/* Earth circle centered at (310, 110), radius 76 */}
          <defs>
            <clipPath id="q3-earth">
              <circle cx="310" cy="110" r="76" />
            </clipPath>
          </defs>
          <circle cx="310" cy="110" r="76" fill="#0EA5E9" />
          <g clipPath="url(#q3-earth)">
            {/* Dark night half (right) */}
            <rect x="310" y="28" width="90" height="164" fill="#1E293B" opacity="0.72" />
            {/* Equator tilted (+23.5 deg: right side up, left side down -> top tilted RIGHT away from Sun) */}
            <line x1="230" y1="140" x2="390" y2="80" stroke="#F8FAFC" strokeWidth="1.8" />
            {/* Tropic of Capricorn (south) */}
            <line x1="235" y1="162" x2="385" y2="106" stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="5 4" />
            {/* Tropic of Cancer (north) */}
            <line x1="235" y1="114" x2="385" y2="58" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="5 4" />
          </g>
          <circle cx="310" cy="110" r="76" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Tilted axis: North pole leans right (away from Sun), South pole leans left (toward Sun) */}
          <line x1="344" y1="22" x2="276" y2="198" stroke="#F8FAFC" strokeWidth="2" />
          <text x="350" y="24" fontSize="11" fontWeight="700" fill="#F8FAFC">
            Kuzey Kutbu
          </text>
          <text x="260" y="211" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FDE68A">
            Güney Kutbu
          </text>
          {/* 90 deg marker on Oğlak Dönencesi */}
          <circle cx="241" cy="138" r="4" fill="#EF4444" />
          <text x="218" y="131" textAnchor="end" fontSize="11" fontWeight="700" fill="#FCA5A5">
            90°
          </text>
          {/* Labels */}
          <text x="398" y="64" fontSize="10.5" fill="#CBD5E1">
            Yengeç Dön.
          </text>
          <text x="398" y="88" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
            Ekvator
          </text>
          <text x="398" y="116" fontSize="10.5" fontWeight="700" fill="#FDE68A">
            Oğlak Dön.
          </text>
          <text x="155" y="156" fontSize="10" fill="#FDE68A">
            21 Aralık (Oğlak Dönencesi’ne dik)
          </text>
        </svg>
      )}

      {diagramId === 'fen1-d1-q4' && (
        <svg viewBox="0 0 520 260" className="mx-auto h-auto w-full max-w-[520px]">
          <rect x="0" y="0" width="520" height="260" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
          {/* Orbit ellipse */}
          <ellipse cx="260" cy="130" rx="170" ry="90" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="6 5" />
          {/* Counterclockwise direction arrows */}
          <polygon points="348,54 334,49 340,62" fill="#DC2626" />
          <polygon points="168,54 182,49 176,62" fill="#DC2626" />
          <polygon points="168,206 176,198 182,211" fill="#DC2626" />
          <polygon points="352,206 340,198 334,211" fill="#DC2626" />
          {/* Sun */}
          <circle cx="260" cy="130" r="24" fill="#F59E0B" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => {
            const rad = (a * Math.PI) / 180;
            return (
              <line
                key={a}
                x1={260 + 29 * Math.cos(rad)}
                y1={130 + 29 * Math.sin(rad)}
                x2={260 + 37 * Math.cos(rad)}
                y2={130 + 37 * Math.sin(rad)}
                stroke="#F59E0B"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            );
          })}
          {/* 4 Earth positions, axis tilted RIGHT (+23 deg) */}
          {[
            { cx: 430, cy: 130, label: 'I. KONUM', lx: 430, ly: 176 },
            { cx: 260, cy: 40, label: 'II. KONUM', lx: 260, ly: 82 },
            { cx: 90, cy: 130, label: 'III. KONUM', lx: 90, ly: 176 },
            { cx: 260, cy: 220, label: 'IV. KONUM', lx: 260, ly: 252 },
          ].map((pos) => (
            <g key={pos.label}>
              <circle cx={pos.cx} cy={pos.cy} r="22" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
              <line x1={pos.cx - 21} y1={pos.cy + 5} x2={pos.cx + 21} y2={pos.cy - 5} stroke="#0F2D59" strokeWidth="1.3" />
              <line x1={pos.cx + 10} y1={pos.cy - 28} x2={pos.cx - 10} y2={pos.cy + 28} stroke="#0F172A" strokeWidth="1.8" strokeDasharray="3 2" />
              <text x={pos.lx} y={pos.ly} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
                {pos.label}
              </text>
            </g>
          ))}
          <text x="366" y="74" fontSize="10.5" fontWeight="700" fill="#475569">
            A
          </text>
          <text x="150" y="74" fontSize="10.5" fontWeight="700" fill="#475569">
            B
          </text>
          <text x="150" y="196" fontSize="10.5" fontWeight="700" fill="#475569">
            C
          </text>
          <text x="366" y="196" fontSize="10.5" fontWeight="700" fill="#475569">
            D
          </text>
        </svg>
      )}

      {diagramId === 'fen1-d1-q8' && (
        <svg viewBox="0 0 490 215" className="mx-auto h-auto w-full max-w-[490px]">
          <rect x="0" y="0" width="490" height="215" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
          {[42, 74, 106, 138, 170].map((y) => (
            <g key={y}>
              <line x1="25" y1={y} x2="210" y2={y} stroke="#F59E0B" strokeWidth="2.4" />
              <polygon points={`210,${y - 4.5} 222,${y} 210,${y + 4.5}`} fill="#F59E0B" />
            </g>
          ))}
          <defs>
            <clipPath id="q8-earth">
              <circle cx="305" cy="108" r="74" />
            </clipPath>
          </defs>
          <circle cx="305" cy="108" r="74" fill="#38BDF8" />
          <g clipPath="url(#q8-earth)">
            <rect x="305" y="28" width="84" height="160" fill="#1E293B" opacity="0.78" />
            <line x1="226" y1="136" x2="384" y2="80" stroke="#FFFFFF" strokeWidth="1.8" />
            <line x1="230" y1="112" x2="380" y2="58" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="4 4" />
            <line x1="230" y1="158" x2="380" y2="104" stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="4 4" />
          </g>
          <circle cx="305" cy="108" r="74" fill="none" stroke="#475569" strokeWidth="1.5" />
          <line x1="336" y1="22" x2="274" y2="194" stroke="#0F172A" strokeWidth="2" />
          <text x="275" y="108" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">
            GÜNDÜZ
          </text>
          <text x="339" y="108" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
            GECE
          </text>
          <text x="390" y="64" fontSize="10" fill="#334155">
            Yengeç Dön.
          </text>
          <text x="390" y="88" fontSize="10" fontWeight="700" fill="#0F172A">
            Ekvator
          </text>
          <text x="390" y="114" fontSize="10" fontWeight="700" fill="#B45309">
            Oğlak Dön.
          </text>
          <text x="305" y="206" textAnchor="middle" fontSize="10" fill="#475569">
            Aydınlanma çizgisi (Kutup noktalarından geçmiyor)
          </text>
          <text x="342" y="20" fontSize="11" fontWeight="700" fill="#0F172A">
            K
          </text>
          <text x="266" y="204" fontSize="11" fontWeight="700" fill="#0F172A">
            G
          </text>
        </svg>
      )}

      {diagramId === 'fen1-d1-q9' && (
        <div className="space-y-4">
          <svg viewBox="0 0 500 150" className="mx-auto h-auto w-full max-w-[490px]">
            <rect x="0" y="0" width="500" height="150" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
            <ellipse cx="250" cy="75" rx="165" ry="52" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
            <circle cx="250" cy="75" r="18" fill="#F59E0B" />
            {/* II. Konum = 21 Haziran (Left) */}
            <circle cx="85" cy="75" r="24" fill="#DBEAFE" stroke="#0284C7" strokeWidth="2" />
            <line x1="62" y1="70" x2="108" y2="80" stroke="#0F172A" strokeWidth="1.2" />
            <circle cx="88" cy="64" r="3.5" fill="#EA580C" />
            <circle cx="82" cy="84" r="3.5" fill="#16A34A" />
            <text x="97" y="67" fontSize="9.5" fontWeight="700" fill="#EA580C">K</text>
            <text x="90" y="88" fontSize="9.5" fontWeight="700" fill="#16A34A">L</text>
            <text x="85" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
              21 Haziran (II)
            </text>
            {/* I. Konum = 21 Aralık (Right) */}
            <circle cx="415" cy="75" r="24" fill="#DBEAFE" stroke="#0284C7" strokeWidth="2" />
            <line x1="392" y1="80" x2="438" y2="70" stroke="#0F172A" strokeWidth="1.2" />
            <circle cx="412" cy="64" r="3.5" fill="#EA580C" />
            <circle cx="418" cy="84" r="3.5" fill="#16A34A" />
            <text x="403" y="67" fontSize="9.5" fontWeight="700" fill="#EA580C">K</text>
            <text x="427" y="88" fontSize="9.5" fontWeight="700" fill="#16A34A">L</text>
            <text x="415" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
              21 Aralık (I)
            </text>
          </svg>
          <div className="flex items-center justify-center gap-5 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#EA580C]" /> K şehri (KYK)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#16A34A]" /> L şehri (GYK)
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { id: 'A', dec: [52, 26], jun: [26, 52] },
              { id: 'B', dec: [26, 52], jun: [52, 26] },
              { id: 'C', dec: [44, 44], jun: [44, 44] },
              { id: 'D', dec: [52, 26], jun: [52, 26] },
            ].map((opt) => (
              <div key={opt.id} className="rounded-lg border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] font-bold text-slate-800 dark:text-slate-200">
                  {opt.id})
                </p>
                <svg viewBox="0 0 110 78" className="w-full">
                  <line x1="12" y1="60" x2="102" y2="60" stroke="#475569" strokeWidth="1.2" />
                  <line x1="12" y1="60" x2="12" y2="8" stroke="#475569" strokeWidth="1.2" />
                  <rect x="20" y={60 - opt.dec[0]} width="11" height={opt.dec[0]} fill="#EA580C" />
                  <rect x="33" y={60 - opt.dec[1]} width="11" height={opt.dec[1]} fill="#16A34A" />
                  <rect x="64" y={60 - opt.jun[0]} width="11" height={opt.jun[0]} fill="#EA580C" />
                  <rect x="77" y={60 - opt.jun[1]} width="11" height={opt.jun[1]} fill="#16A34A" />
                  <text x="32" y="72" textAnchor="middle" fontSize="8" fill="#475569">21 Ara</text>
                  <text x="76" y="72" textAnchor="middle" fontSize="8" fill="#475569">21 Haz</text>
                </svg>
              </div>
            ))}
          </div>
        </div>
      )}

      {diagramId === 'fen1-d1-q10' && (
        <svg viewBox="0 0 520 190" className="mx-auto h-auto w-full max-w-[520px]">
          <rect x="0" y="0" width="520" height="190" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
          <ellipse cx="260" cy="95" rx="195" ry="64" fill="none" stroke="#64748B" strokeWidth="2" strokeDasharray="6 5" />
          {/* Off-center Sun */}
          <circle cx="320" cy="95" r="22" fill="#F59E0B" />
          {/* Distance lines */}
          <line x1="88" y1="95" x2="294" y2="95" stroke="#0F2D59" strokeWidth="2" />
          <text x="190" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F2D59">
            152.500.000 km
          </text>
          <line x1="346" y1="95" x2="432" y2="95" stroke="#B91C1C" strokeWidth="2" />
          <text x="390" y="86" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#B91C1C">
            147.500.000 km
          </text>
          {/* Earth 4 Temmuz */}
          <circle cx="65" cy="95" r="19" fill="#0284C7" />
          <circle cx="61" cy="91" r="6" fill="#16A34A" />
          <text x="65" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
            4 Temmuz
          </text>
          {/* Earth 3 Ocak */}
          <circle cx="455" cy="95" r="19" fill="#0284C7" />
          <circle cx="459" cy="98" r="6" fill="#16A34A" />
          <text x="455" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
            3 Ocak
          </text>
        </svg>
      )}

      {diagramId === 'fen1-d1-q12' && (
        <svg viewBox="0 0 520 185" className="mx-auto h-auto w-full max-w-[520px]">
          <rect x="0" y="0" width="520" height="185" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
          {[
            { name: 'Doruk', x: 90, wet: 24, dry: 25 },
            { name: 'Duygu', x: 260, wet: 22, dry: 25 },
            { name: 'Duru', x: 430, wet: 23, dry: 25 },
          ].map((item) => {
            const wetH = 42 + (item.wet - 20) * 8;
            const dryH = 42 + (item.dry - 20) * 8;
            return (
              <g key={item.name}>
                {/* Base circle */}
                <ellipse cx={item.x} cy="140" rx="56" ry="20" fill="#65A30D" opacity="0.88" />
                {/* Wet bulb */}
                <rect x={item.x - 28} y="42" width="14" height="84" rx="7" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
                <rect x={item.x - 25} y={120 - wetH} width="8" height={wetH} rx="3" fill="#0284C7" />
                <circle cx={item.x - 21} cy="126" r="10" fill="#0284C7" stroke="#1E293B" strokeWidth="1.5" />
                <text x={item.x - 21} y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">
                  {item.wet} °C
                </text>
                <text x={item.x - 21} y="146" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">
                  ıslak
                </text>
                {/* Dry bulb */}
                <rect x={item.x + 14} y="42" width="14" height="84" rx="7" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
                <rect x={item.x + 17} y={120 - dryH} width="8" height={dryH} rx="3" fill="#DC2626" />
                <circle cx={item.x + 21} cy="126" r="10" fill="#DC2626" stroke="#1E293B" strokeWidth="1.5" />
                <text x={item.x + 21} y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">
                  {item.dry} °C
                </text>
                <text x={item.x + 21} y="146" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">
                  kuru
                </text>
                <text x={item.x} y="176" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0F172A">
                  {item.name}
                </text>
              </g>
            );
          })}
        </svg>
      )}

      {diagramId === 'fen1-d1-q13' && (
        <svg viewBox="0 0 540 245" className="mx-auto h-auto w-full max-w-[540px]">
          <rect x="0" y="0" width="540" height="245" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="52" y="24" fontSize="10.5" fontWeight="700" fill="#1E3A8A">Yağış (mm)</text>
          <text x="488" y="24" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#DC2626">Sıcaklık (°C)</text>
          {/* Grid */}
          {[0, 50, 100, 150, 200, 250, 300].map((v, i) => {
            const y = 200 - i * 26;
            const tVal = -20 + i * 10;
            return (
              <g key={v}>
                <line x1="56" y1={y} x2="480" y2={y} stroke={i === 0 ? '#334155' : '#E2E8F0'} strokeWidth={i === 0 ? '1.5' : '1'} />
                <text x="48" y={y + 4} textAnchor="end" fontSize="9.5" fill="#475569">{v}</text>
                <text x="488" y={y + 4} fontSize="9.5" fill="#DC2626">{tVal}</text>
              </g>
            );
          })}
          {(() => {
            const months = ['O', 'Ş', 'M', 'N', 'M', 'H', 'T', 'A', 'E', 'E', 'K', 'A'];
            const rain = [82, 92, 65, 50, 28, 12, 8, 10, 20, 32, 46, 72];
            const temp = [11, 12, 11, 14, 17, 21, 23, 23, 19, 15, 13, 12];
            const slot = 424 / 12;
            const pts = temp.map((t, i) => {
              const x = 56 + i * slot + slot / 2;
              const y = 200 - ((t + 20) / 60) * 156;
              return `${x},${y}`;
            });
            return (
              <>
                {months.map((m, i) => {
                  const x = 56 + i * slot + slot / 2;
                  const bh = (rain[i] / 300) * 156;
                  return (
                    <g key={i}>
                      <rect x={x - 7} y={200 - bh} width="14" height={bh} rx="1.5" fill="#1E3A8A" />
                      <text x={x} y="218" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#334155">
                        {m}
                      </text>
                    </g>
                  );
                })}
                <polyline fill="none" stroke="#DC2626" strokeWidth="2.5" points={pts.join(' ')} />
                {temp.map((t, i) => {
                  const x = 56 + i * slot + slot / 2;
                  const y = 200 - ((t + 20) / 60) * 156;
                  return <circle key={i} cx={x} cy={y} r="3.5" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />;
                })}
              </>
            );
          })()}
          <g transform="translate(185, 232)">
            <rect x="0" y="-8" width="10" height="8" fill="#1E3A8A" />
            <text x="15" y="0" fontSize="10" fill="#334155">Yağış miktarı</text>
            <line x1="98" y1="-4" x2="116" y2="-4" stroke="#DC2626" strokeWidth="2.5" />
            <circle cx="107" cy="-4" r="2.8" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.5" />
            <text x="122" y="0" fontSize="10" fill="#334155">Sıcaklık</text>
          </g>
        </svg>
      )}

      {diagramId === 'fen1-d1-q14' && (
        <svg viewBox="0 0 520 190" className="mx-auto h-auto w-full max-w-[520px]">
          <rect x="0" y="0" width="520" height="190" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="260" y="26" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9A3412">
            ATMOSFERDEKİ SU BUHARININ YERYÜZÜNE GERİ DÖNÜŞÜ
          </text>
          {/* Arrows from top */}
          <path d="M 230 34 Q 160 44 138 66" fill="none" stroke="#F97316" strokeWidth="2" />
          <path d="M 290 34 Q 360 44 382 66" fill="none" stroke="#F97316" strokeWidth="2" />
          {/* Left Box */}
          <rect x="28" y="68" width="212" height="44" rx="16" fill="#0284C7" />
          <text x="134" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
            Su Buharı Gökyüzüne Yakın
          </text>
          <text x="134" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
            Yerlerde Yoğuşuyorsa
          </text>
          {/* Right Box */}
          <rect x="280" y="68" width="212" height="44" rx="16" fill="#EA580C" />
          <text x="386" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
            Su Buharı Yeryüzüne Yakın
          </text>
          <text x="386" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
            Yerlerde Yoğuşuyorsa
          </text>
          {/* Connectors */}
          <line x1="65" y1="112" x2="65" y2="140" stroke="#334155" strokeWidth="1.5" />
          <line x1="134" y1="112" x2="134" y2="140" stroke="#334155" strokeWidth="1.5" />
          <line x1="203" y1="112" x2="203" y2="140" stroke="#334155" strokeWidth="1.5" />
          <line x1="335" y1="112" x2="335" y2="140" stroke="#334155" strokeWidth="1.5" />
          <line x1="437" y1="112" x2="437" y2="140" stroke="#334155" strokeWidth="1.5" />
          {/* Shapes */}
          <polygon points="65,142 50,168 80,168" fill="#DC2626" stroke="#1E293B" strokeWidth="1.2" />
          <text x="65" y="183" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#334155">Üçgen</text>
          <polygon points="134,141 139,152 151,152 141,159 145,170 134,163 123,170 127,159 117,152 129,152" fill="#22C55E" stroke="#1E293B" strokeWidth="1.2" />
          <text x="134" y="183" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#334155">Yıldız</text>
          <rect x="190" y="144" width="26" height="24" fill="#3B82F6" stroke="#1E293B" strokeWidth="1.2" />
          <text x="203" y="183" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#334155">Dikdörtgen</text>
          <polygon points="335,142 350,152 344,169 326,169 320,152" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.2" />
          <text x="335" y="183" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#334155">Beşgen</text>
          <polygon points="437,142 451,149 451,163 437,170 423,163 423,149" fill="#65A30D" stroke="#1E293B" strokeWidth="1.2" />
          <text x="437" y="183" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#334155">Altıgen</text>
        </svg>
      )}

      {diagramId === 'fen1-d1-q16' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <svg viewBox="0 0 260 155" className="w-full rounded-lg border border-slate-200 bg-white">
              <circle cx="145" cy="28" r="14" fill="#F59E0B" />
              <rect x="12" y="124" width="90" height="22" fill="#78350F" />
              <text x="57" y="139" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">Kara (Batı)</text>
              <rect x="102" y="124" width="146" height="22" fill="#0284C7" />
              <text x="175" y="139" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">Deniz (Doğu)</text>
              <line x1="65" y1="54" x2="65" y2="124" stroke="#334155" strokeWidth="2.5" />
              <line x1="46" y1="68" x2="84" y2="68" stroke="#0F172A" strokeWidth="2" />
              <polygon points="84,63 94,68 84,73" fill="#0F172A" />
              <text x="98" y="72" fontSize="9.5" fontWeight="600" fill="#334155">Rüzgâr gülü</text>
              <circle cx="65" cy="96" r="10" fill="#E2E8F0" stroke="#334155" strokeWidth="1.5" />
              <text x="90" y="99" fontSize="9.5" fontWeight="600" fill="#334155">Anemometre</text>
            </svg>
            <svg viewBox="0 0 260 155" className="w-full rounded-lg border border-slate-200 bg-white">
              <text x="14" y="18" fontSize="9.5" fontWeight="700" fill="#0F172A">Dakikadaki dönüş sayısı</text>
              <line x1="28" y1="126" x2="236" y2="126" stroke="#334155" strokeWidth="1.5" />
              <line x1="28" y1="126" x2="28" y2="28" stroke="#334155" strokeWidth="1.5" />
              {[
                { label: '12:00', h: 52 },
                { label: '15:00', h: 82 },
                { label: '18:00', h: 36 },
                { label: '21:00', h: 10 },
                { label: '24:00', h: 24 },
              ].map((b, i) => (
                <g key={b.label}>
                  <rect x={42 + i * 38} y={126 - b.h} width="20" height={b.h} rx="1.5" fill="#EA580C" />
                  <text x={52 + i * 38} y="140" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="#334155">
                    {b.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse overflow-hidden rounded-lg bg-white text-left text-xs dark:bg-slate-900">
              <thead>
                <tr className="bg-[#0F2D59] text-white">
                  <th className="border border-slate-200 px-3 py-2 font-semibold">Saat</th>
                  <th className="border border-slate-200 px-3 py-2 font-semibold">
                    Rüzgâr Gülündeki Okun Ucunun Gösterdiği Yön
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['12:00', 'Doğu'],
                  ['15:00', 'Doğu'],
                  ['18:00', 'Doğu'],
                  ['21:00', 'Doğu'],
                  ['24:00', 'Batı'],
                ].map(([saat, yon]) => (
                  <tr key={saat} className="even:bg-slate-50 dark:even:bg-slate-800/60">
                    <td className="border border-slate-200 px-3 py-1.5 font-mono font-semibold text-slate-900 dark:border-slate-800 dark:text-slate-100">
                      {saat}
                    </td>
                    <td className="border border-slate-200 px-3 py-1.5 text-slate-700 dark:border-slate-800 dark:text-slate-300">
                      {yon}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {diagramId === 'fen1-d1-q19' && (
        <svg viewBox="0 0 520 185" className="mx-auto h-auto w-full max-w-[520px]">
          <rect x="0" y="0" width="520" height="185" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
          {[
            { id: 'K düzeneği', gas: 'Karbondioksit', mass: '200 g', fill: '#FEF08A', x: 40 },
            { id: 'L düzeneği', gas: 'Metan', mass: '200 g', fill: '#E2E8F0', x: 162 },
            { id: 'M düzeneği', gas: 'Diazot monoksit', mass: '200 g', fill: '#DCFCE7', x: 284 },
            { id: 'N düzeneği', gas: 'Karbondioksit', mass: '100 g', fill: '#FEF9C3', x: 406 },
          ].map((jar) => (
            <g key={jar.id}>
              <rect x={jar.x} y="56" width="76" height="98" rx="4" fill={jar.fill} stroke="#0F172A" strokeWidth="2" />
              <rect x={jar.x} y="50" width="76" height="9" rx="2" fill="#0F172A" />
              {/* Thermometer */}
              <rect x={jar.x + 35} y="16" width="6" height="44" rx="3" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.2" />
              <rect x={jar.x + 37} y="34" width="2" height="24" fill="#DC2626" />
              <text x={jar.x + 38} y="102" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">
                {jar.gas}
              </text>
              <text x={jar.x + 38} y="122" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F2D59">
                {jar.mass}
              </text>
              <text x={jar.x + 38} y="172" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">
                {jar.id}
              </text>
            </g>
          ))}
        </svg>
      )}

      {diagramId === 'fen1-d1-q20' && (
        <div className="space-y-3">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse overflow-hidden rounded-lg bg-white text-left text-xs dark:bg-slate-900">
              <thead>
                <tr className="bg-[#0F2D59] text-white">
                  <th className="w-28 border border-slate-200 px-3 py-2 font-semibold">Renk Kodu</th>
                  <th className="border border-slate-200 px-3 py-2 font-semibold">Uyarı Seviyesi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-200 bg-emerald-600 px-3 py-2 font-bold text-white">YEŞİL</td>
                  <td className="border border-slate-200 px-3 py-2 text-slate-700 dark:border-slate-800 dark:text-slate-300">
                    Uyarı yapılmasını gerektiren meteorolojik bir olay tahmin edilmemektedir.
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-200 bg-yellow-400 px-3 py-2 font-bold text-slate-950">SARI</td>
                  <td className="border border-slate-200 px-3 py-2 text-slate-700 dark:border-slate-800 dark:text-slate-300">
                    Hava durumu potansiyel tehlikelidir. Meteorolojik şartlardan etkilenebilecek faaliyetler konusunda dikkatli olunmalıdır.
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-200 bg-orange-500 px-3 py-2 font-bold text-white">TURUNCU</td>
                  <td className="border border-slate-200 px-3 py-2 text-slate-700 dark:border-slate-800 dark:text-slate-300">
                    Hava durumu tehlikelidir. Hasar ve kayıpların oluşması muhtemeldir. Çok tedbirli olmalı ve güncel tahminler takip edilmelidir.
                  </td>
                </tr>
                <tr>
                  <td className="border border-slate-200 bg-red-600 px-3 py-2 font-bold text-white">KIRMIZI</td>
                  <td className="border border-slate-200 px-3 py-2 text-slate-700 dark:border-slate-800 dark:text-slate-300">
                    Hava durumu çok tehlikelidir. Geniş alan üzerinde hayatı tehdit eder. Güncel tahminler sıklıkla takip edilmelidir.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
            <p className="mb-1.5 font-bold text-slate-900 dark:text-slate-100">
              Meteoroloji Genel Müdürlüğü’nün renk kodu açıklamaları:
            </p>
            <p><strong>I.</strong> 23 Haziran’da İstanbul için kuvvetli yağış ve dolu uyarısına <strong>sarı kod</strong> verildi.</p>
            <p><strong>II.</strong> 5 Ocak’ta İstanbul’da 10 cm kalınlığa ulaşacak kar yağışı için <strong>turuncu kod</strong> verildi.</p>
            <p><strong>III.</strong> 5 Aralık’ta Erzurum’da beklenen 10 cm kar yağışı için <strong>yeşil kod</strong> verildi.</p>
          </div>
        </div>
      )}

      {note && (
        <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
          {note}
        </p>
      )}
    </div>
  );
}
