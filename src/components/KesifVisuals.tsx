import React from 'react';
import type { KesifMcqDiagramType } from '../data/kesifTypes';

interface PictureIconProps {
  iconKey: string;
  filled?: boolean;
  targetFill?: string;
}

export function KesifPictureIcon({ iconKey, filled = false, targetFill }: PictureIconProps) {
  const f = (color: string, fallback = 'none') => (filled ? color : fallback);
  const stroke = 'stroke-slate-800 dark:stroke-slate-200';
  const common = {
    viewBox: '0 0 100 100',
    className: `w-20 h-20 sm:w-24 sm:h-24 transition-all duration-300 ${stroke}`,
    fill: 'none',
    strokeWidth: 3.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (iconKey) {
    // Unit 1: Friendship
    case 'birthday-cake':
      return (
        <svg {...common}>
          <ellipse cx="50" cy="82" rx="34" ry="5" fill={f('#e2e8f0')} />
          <rect x="22" y="54" width="56" height="26" rx="4" fill={f('#f472b6')} />
          <rect x="30" y="34" width="40" height="20" rx="3" fill={f('#f9a8d4')} />
          <path d="M22 62 Q29 69 36 62 T50 62 T64 62 T78 62" fill="none" />
          <circle cx="34" cy="72" r="2.2" />
          <circle cx="50" cy="72" r="2.2" />
          <circle cx="66" cy="72" r="2.2" />
          <rect x="37" y="21" width="5" height="13" fill={f('#fde047')} />
          <rect x="47.5" y="18" width="5" height="16" fill={f('#fde047')} />
          <rect x="58" y="21" width="5" height="13" fill={f('#fde047')} />
          <path d="M39.5 11 C36 16 43 16 39.5 21" fill={f('#fb923c')} />
          <path d="M50 8 C46.5 13 53.5 13 50 18" fill={f('#fb923c')} />
          <path d="M60.5 11 C57 16 64 16 60.5 21" fill={f('#fb923c')} />
        </svg>
      );
    case 'balloons':
      return (
        <svg {...common}>
          <ellipse cx="30" cy="40" rx="14" ry="18" fill={f('#ef4444')} />
          <ellipse cx="50" cy="32" rx="15" ry="19" fill={f('#3b82f6')} />
          <ellipse cx="70" cy="40" rx="14" ry="18" fill={f('#ef4444')} />
          <path d="M30 58 Q36 72 44 86" />
          <path d="M50 51 Q48 68 48 86" />
          <path d="M70 58 Q62 72 52 86" />
        </svg>
      );
    case 'gift':
      return (
        <svg {...common}>
          <rect x="22" y="40" width="56" height="44" rx="3" fill={f('#22c55e')} />
          <rect x="17" y="30" width="66" height="14" rx="3" fill={f('#16a34a')} />
          <rect x="44" y="30" width="12" height="54" fill={f('#fef08a')} />
          <path d="M50 30 C35 12 24 22 36 30" fill={f('#fde047')} />
          <path d="M50 30 C65 12 76 22 64 30" fill={f('#fde047')} />
          <circle cx="32" cy="58" r="2.5" />
          <circle cx="68" cy="68" r="2.5" />
          <circle cx="33" cy="74" r="2.5" />
        </svg>
      );
    case 'invitation-card':
      return (
        <svg {...common}>
          <rect x="18" y="40" width="64" height="44" rx="3" fill={f('#fde68a')} />
          <rect x="26" y="18" width="48" height="38" rx="3" fill={f('#ffffff')} />
          <path d="M18 40 L50 64 L82 40" fill="none" />
          <path d="M18 84 L41 58" />
          <path d="M82 84 L59 58" />
          <path d="M50 47 C46 41 39 44 43 50 L50 56 L57 50 C61 44 54 41 50 47 Z" fill={f('#ef4444')} />
          <text x="50" y="31" textAnchor="middle" className="fill-slate-800 stroke-none text-[8px] font-bold">
            INVITED!
          </text>
        </svg>
      );
    case 'party-hat':
      return (
        <svg {...common}>
          <polygon points="50,18 24,78 76,78" fill={f('#a855f7')} />
          <line x1="39" y1="44" x2="61" y2="44" />
          <line x1="32" y1="60" x2="68" y2="60" />
          <line x1="27" y1="71" x2="73" y2="71" />
          <path d="M24 78 L30 85 L36 78 L42 85 L48 78 L54 85 L60 78 L66 85 L72 78 L76 83" fill="none" />
          <circle cx="50" cy="14" r="5" fill={f('#fde047')} />
        </svg>
      );

    // Unit 2: Teen Life
    case 'headphones':
      return (
        <svg {...common}>
          <path d="M24 58 C24 24 76 24 76 58" strokeWidth="6" />
          <rect x="16" y="54" width="16" height="28" rx="6" fill={f('#a855f7')} />
          <rect x="68" y="54" width="16" height="28" rx="6" fill={f('#a855f7')} />
          <line x1="24" y1="60" x2="24" y2="76" />
          <line x1="76" y1="60" x2="76" y2="76" />
        </svg>
      );
    case 'football':
      return (
        <svg {...common}>
          <circle cx="50" cy="50" r="32" fill={f('#f8fafc')} />
          <polygon points="50,34 64,44 58,61 42,61 36,44" fill={f('#1e293b')} />
          <line x1="50" y1="34" x2="50" y2="18" />
          <line x1="64" y1="44" x2="79" y2="38" />
          <line x1="58" y1="61" x2="71" y2="74" />
          <line x1="42" y1="61" x2="29" y2="74" />
          <line x1="36" y1="44" x2="21" y2="38" />
        </svg>
      );
    case 'book':
      return (
        <svg {...common}>
          <path d="M16 26 Q34 20 50 30 L50 78 Q34 68 16 74 Z" fill={f('#facc15')} />
          <path d="M84 26 Q66 20 50 30 L50 78 Q66 68 84 74 Z" fill={f('#fde047')} />
          <line x1="24" y1="38" x2="42" y2="41" />
          <line x1="24" y1="48" x2="42" y2="51" />
          <line x1="24" y1="58" x2="42" y2="61" />
          <line x1="58" y1="41" x2="76" y2="38" />
          <line x1="58" y1="51" x2="76" y2="48" />
          <line x1="58" y1="61" x2="76" y2="58" />
        </svg>
      );
    case 'game-controller':
      return (
        <svg {...common}>
          <path
            d="M28 36 H72 C82 36 86 58 82 72 C79 80 71 78 65 68 H35 C29 78 21 80 18 72 C14 58 18 36 28 36 Z"
            fill={f('#64748b')}
          />
          <line x1="31" y1="47" x2="31" y2="61" />
          <line x1="24" y1="54" x2="38" y2="54" />
          <circle cx="66" cy="48" r="2.8" fill={f('#ef4444')} />
          <circle cx="72" cy="54" r="2.8" fill={f('#3b82f6')} />
          <circle cx="66" cy="60" r="2.8" fill={f('#22c55e')} />
          <circle cx="60" cy="54" r="2.8" fill={f('#facc15')} />
          <line x1="45" y1="50" x2="49" y2="50" />
          <line x1="52" y1="50" x2="56" y2="50" />
        </svg>
      );
    case 'paint-palette':
      return (
        <svg {...common}>
          <path
            d="M50 20 C72 20 84 34 80 54 C76 68 62 64 58 72 C55 78 44 82 32 76 C16 68 16 42 28 28 C34 22 42 20 50 20 Z"
            fill={f('#fde68a')}
          />
          <circle cx="34" cy="44" r="4.5" fill={f('#ef4444')} />
          <circle cx="48" cy="34" r="4.5" fill={f('#3b82f6')} />
          <circle cx="64" cy="40" r="4.5" fill={f('#22c55e')} />
          <circle cx="38" cy="61" r="4.5" fill={f('#facc15')} />
          <circle cx="64" cy="56" r="5" fill={f('#ffffff')} />
          <line x1="52" y1="62" x2="78" y2="26" strokeWidth="4" />
        </svg>
      );

    // Unit 3: In the Kitchen
    case 'pot':
      return (
        <svg {...common}>
          <rect x="22" y="42" width="56" height="36" rx="6" fill={f('#ef4444')} />
          <path d="M22 42 Q50 30 78 42 Z" fill={f('#dc2626')} />
          <rect x="44" y="30" width="12" height="6" rx="2" fill={f('#94a3b8')} />
          <line x1="14" y1="50" x2="22" y2="50" strokeWidth="4" />
          <line x1="78" y1="50" x2="86" y2="50" strokeWidth="4" />
          <path d="M38 24 Q34 18 38 12" />
          <path d="M50 22 Q46 16 50 10" />
          <path d="M62 24 Q58 18 62 12" />
        </svg>
      );
    case 'frying-pan':
      return (
        <svg {...common}>
          <circle cx="42" cy="52" r="24" fill={f('#334155')} />
          <circle cx="42" cy="52" r="14" fill={f('#fef9c3')} />
          <circle cx="42" cy="52" r="6" fill={f('#facc15')} />
          <line x1="59" y1="69" x2="82" y2="86" strokeWidth="6" />
        </svg>
      );
    case 'bowl':
      return (
        <svg {...common}>
          <path d="M18 46 Q18 78 50 78 Q82 78 82 46 Z" fill={f('#3b82f6')} />
          <ellipse cx="50" cy="46" rx="32" ry="7" fill={f('#93c5fd')} />
          <line x1="58" y1="45" x2="72" y2="18" strokeWidth="4" />
          <line x1="38" y1="80" x2="62" y2="80" strokeWidth="4" />
        </svg>
      );
    case 'cutting-board':
      return (
        <svg {...common}>
          <rect x="18" y="34" width="58" height="44" rx="6" fill={f('#d97706')} />
          <rect x="76" y="48" width="10" height="16" rx="4" fill={f('#b45309')} />
          <circle cx="81" cy="56" r="2.2" fill={f('#ffffff')} />
          <circle cx="34" cy="52" r="7" fill={f('#ef4444')} />
          <circle cx="48" cy="58" r="6" fill={f('#22c55e')} />
          <line x1="36" y1="62" x2="72" y2="28" strokeWidth="5" />
        </svg>
      );
    case 'oven':
      return (
        <svg {...common}>
          <rect x="20" y="18" width="60" height="66" rx="5" fill={f('#cbd5e1')} />
          <line x1="20" y1="34" x2="80" y2="34" />
          <circle cx="33" cy="26" r="3" fill={f('#ef4444')} />
          <circle cx="45" cy="26" r="3" fill={f('#facc15')} />
          <circle cx="57" cy="26" r="3" fill={f('#22c55e')} />
          <rect x="65" y="23" width="9" height="6" rx="1" fill={f('#38bdf8')} />
          <rect x="28" y="44" width="44" height="30" rx="3" fill={f('#1e293b')} />
          <line x1="34" y1="40" x2="66" y2="40" strokeWidth="4" />
          <path d="M36 68 Q50 54 64 68" fill={f('#f59e0b')} />
        </svg>
      );

    // Unit 4: On the Phone
    case 'smartphone':
      return (
        <svg {...common}>
          <rect x="30" y="12" width="40" height="76" rx="7" fill={f('#1e293b')} />
          <rect x="35" y="22" width="30" height="54" rx="2" fill={f('#e2e8f0')} />
          <circle cx="50" cy="40" r="8" fill={f('#64748b')} />
          <circle cx="43" cy="60" r="5" fill={f('#ef4444')} />
          <circle cx="57" cy="60" r="5" fill={f('#22c55e')} />
          <line x1="46" y1="81" x2="54" y2="81" strokeWidth="3" />
        </svg>
      );
    case 'telephone':
      return (
        <svg {...common}>
          <path d="M22 36 Q50 20 78 36 L82 44 Q68 46 66 38 Q50 32 34 38 Q32 46 18 44 Z" fill={f('#dc2626')} />
          <path d="M26 50 H74 L80 78 H20 Z" fill={f('#ef4444')} />
          <circle cx="50" cy="64" r="10" fill={f('#f8fafc')} />
          <circle cx="50" cy="59" r="1.5" />
          <circle cx="55" cy="64" r="1.5" />
          <circle cx="50" cy="69" r="1.5" />
          <circle cx="45" cy="64" r="1.5" />
          <path d="M78 68 Q90 72 86 84" />
        </svg>
      );
    case 'notebook':
      return (
        <svg {...common}>
          <rect x="22" y="20" width="48" height="62" rx="4" fill={f('#fde047')} />
          <circle cx="30" cy="20" r="3" />
          <circle cx="40" cy="20" r="3" />
          <circle cx="50" cy="20" r="3" />
          <circle cx="60" cy="20" r="3" />
          <line x1="30" y1="36" x2="62" y2="36" />
          <line x1="30" y1="47" x2="62" y2="47" />
          <line x1="30" y1="58" x2="62" y2="58" />
          <line x1="30" y1="69" x2="52" y2="69" />
          <line x1="60" y1="74" x2="82" y2="28" strokeWidth="5" className="stroke-amber-600" />
        </svg>
      );
    case 'charger':
      return (
        <svg {...common}>
          <line x1="42" y1="16" x2="42" y2="30" strokeWidth="4" />
          <line x1="58" y1="16" x2="58" y2="30" strokeWidth="4" />
          <rect x="33" y="30" width="34" height="32" rx="6" fill={f('#38bdf8')} />
          <polygon points="52,36 44,48 51,48 47,57 57,44 50,44" fill={f('#facc15')} />
          <path d="M50 62 V74 Q50 84 36 84 Q24 84 24 72 V64" />
          <rect x="20" y="56" width="8" height="8" rx="1" fill={f('#94a3b8')} />
        </svg>
      );
    case 'earphones':
      return (
        <svg {...common}>
          <circle cx="32" cy="30" r="9" fill={f('#94a3b8')} />
          <circle cx="68" cy="30" r="9" fill={f('#94a3b8')} />
          <circle cx="32" cy="30" r="4" fill={f('#1e293b')} />
          <circle cx="68" cy="30" r="4" fill={f('#1e293b')} />
          <path d="M32 39 V52 Q32 66 50 72" />
          <path d="M68 39 V52 Q68 66 50 72" />
          <line x1="50" y1="72" x2="50" y2="82" strokeWidth="4" />
          <rect x="46" y="80" width="8" height="9" rx="1" fill={f('#475569')} />
        </svg>
      );

    // Unit 5: The Internet
    case 'laptop':
      return (
        <svg {...common}>
          <rect x="20" y="24" width="60" height="40" rx="4" fill={f('#94a3b8')} />
          <rect x="26" y="30" width="48" height="28" rx="2" fill={f('#e0f2fe')} />
          <line x1="26" y1="38" x2="74" y2="38" />
          <rect x="31" y="43" width="14" height="10" fill={f('#38bdf8')} />
          <line x1="50" y1="45" x2="68" y2="45" />
          <line x1="50" y1="51" x2="64" y2="51" />
          <path d="M12 72 L20 64 H80 L88 72 Z" fill={f('#64748b')} />
        </svg>
      );
    case 'mouse':
      return (
        <svg {...common}>
          <rect x="33" y="28" width="34" height="54" rx="17" fill={f('#3b82f6')} />
          <line x1="33" y1="48" x2="67" y2="48" />
          <line x1="50" y1="28" x2="50" y2="48" />
          <rect x="47" y="34" width="6" height="9" rx="3" fill={f('#e2e8f0')} />
          <path d="M50 28 C50 18 62 16 62 10" />
        </svg>
      );
    case 'router':
      return (
        <svg {...common}>
          <line x1="30" y1="54" x2="30" y2="28" strokeWidth="4" />
          <line x1="70" y1="54" x2="70" y2="28" strokeWidth="4" />
          <rect x="18" y="54" width="64" height="24" rx="5" fill={f('#22c55e')} />
          <circle cx="30" cy="66" r="2.5" fill={f('#fef08a')} />
          <circle cx="40" cy="66" r="2.5" fill={f('#fef08a')} />
          <circle cx="50" cy="66" r="2.5" fill={f('#fef08a')} />
          <circle cx="60" cy="66" r="2.5" fill={f('#fef08a')} />
          <path d="M40 24 Q50 14 60 24" />
          <path d="M44 30 Q50 23 56 30" />
          <circle cx="50" cy="36" r="2" />
        </svg>
      );
    case 'tablet':
      return (
        <svg {...common}>
          <rect x="24" y="14" width="52" height="72" rx="6" fill={f('#334155')} />
          <rect x="30" y="22" width="40" height="56" rx="2" fill={f('#f8fafc')} />
          <rect x="35" y="28" width="8" height="8" rx="2" fill={f('#ef4444')} />
          <rect x="46" y="28" width="8" height="8" rx="2" fill={f('#facc15')} />
          <rect x="57" y="28" width="8" height="8" rx="2" fill={f('#22c55e')} />
          <rect x="35" y="40" width="8" height="8" rx="2" fill={f('#3b82f6')} />
          <rect x="46" y="40" width="8" height="8" rx="2" fill={f('#a855f7')} />
          <rect x="57" y="40" width="8" height="8" rx="2" fill={f('#f97316')} />
          <rect x="35" y="52" width="8" height="8" rx="2" fill={f('#14b8a6')} />
          <rect x="46" y="52" width="8" height="8" rx="2" fill={f('#ec4899')} />
          <rect x="57" y="52" width="8" height="8" rx="2" fill={f('#64748b')} />
        </svg>
      );
    case 'usb-stick':
      return (
        <svg {...common}>
          <g transform="rotate(35 50 50)">
            <rect x="38" y="34" width="24" height="44" rx="5" fill={f('#8b5cf6')} />
            <rect x="42" y="18" width="16" height="16" fill={f('#cbd5e1')} />
            <rect x="45" y="22" width="3" height="5" />
            <rect x="52" y="22" width="3" height="5" />
            <rect x="43" y="44" width="14" height="14" rx="2" fill={f('#e2e8f0')} />
            <circle cx="50" cy="69" r="3" fill={f('#f8fafc')} />
          </g>
        </svg>
      );

    // Unit 6: Adventures
    case 'parachute':
      return (
        <svg {...common}>
          <path d="M18 42 Q50 10 82 42 Z" fill={f('#f97316')} />
          <line x1="18" y1="42" x2="50" y2="62" />
          <line x1="39" y1="42" x2="50" y2="62" />
          <line x1="61" y1="42" x2="50" y2="62" />
          <line x1="82" y1="42" x2="50" y2="62" />
          <circle cx="50" cy="62" r="5" fill={f('#fde68a')} />
          <line x1="50" y1="67" x2="50" y2="80" />
          <line x1="50" y1="71" x2="40" y2="66" />
          <line x1="50" y1="71" x2="60" y2="66" />
          <line x1="50" y1="80" x2="43" y2="89" />
          <line x1="50" y1="80" x2="57" y2="89" />
        </svg>
      );
    case 'mountain':
      return (
        <svg {...common}>
          <polygon points="14,80 42,34 68,80" fill={f('#94a3b8')} />
          <polygon points="36,80 62,24 88,80" fill={f('#64748b')} />
          <polygon points="54,41 62,24 70,41 64,38 59,42" fill={f('#f8fafc')} />
          <line x1="62" y1="24" x2="62" y2="10" />
          <polygon points="62,10 76,14 62,19" fill={f('#ef4444')} />
          <path d="M22 80 Q44 64 56 48" strokeDasharray="4 4" />
        </svg>
      );
    case 'surfboard':
      return (
        <svg {...common}>
          <g transform="rotate(-35 48 44)">
            <ellipse cx="48" cy="44" rx="28" ry="8" fill={f('#facc15')} />
            <line x1="22" y1="44" x2="74" y2="44" />
          </g>
          <path d="M12 66 Q30 48 52 60 T88 54 L88 82 H12 Z" fill={f('#38bdf8')} />
          <path d="M16 74 Q34 66 54 74 T84 72" />
        </svg>
      );
    case 'canoe':
      return (
        <svg {...common}>
          <path d="M14 54 Q50 74 86 54 Q50 64 14 54 Z" fill={f('#ef4444')} />
          <line x1="36" y1="68" x2="66" y2="24" strokeWidth="4" />
          <ellipse cx="69" cy="20" rx="5" ry="9" transform="rotate(32 69 20)" fill={f('#fde047')} />
          <path d="M14 74 Q26 68 38 74 T62 74 T86 74" />
          <path d="M14 84 Q26 78 38 84 T62 84 T86 84" />
        </svg>
      );
    case 'bicycle':
      return (
        <svg {...common}>
          <circle cx="28" cy="64" r="16" fill={f('#e2e8f0')} />
          <circle cx="72" cy="64" r="16" fill={f('#e2e8f0')} />
          <line x1="28" y1="64" x2="46" y2="42" />
          <line x1="46" y1="42" x2="70" y2="42" />
          <line x1="28" y1="64" x2="54" y2="64" />
          <line x1="54" y1="64" x2="70" y2="42" />
          <line x1="72" y1="64" x2="66" y2="30" />
          <line x1="60" y1="30" x2="74" y2="30" strokeWidth="4" />
          <line x1="46" y1="42" x2="42" y2="32" />
          <line x1="36" y1="32" x2="48" y2="32" strokeWidth="4" />
        </svg>
      );

    // Unit 7: Tourism
    case 'suitcase':
      return (
        <svg {...common}>
          <path d="M38 26 V18 C38 14 62 14 62 18 V26" />
          <rect x="20" y="26" width="60" height="52" rx="7" fill={f('#b45309')} />
          <line x1="36" y1="26" x2="36" y2="78" />
          <line x1="64" y1="26" x2="64" y2="78" />
          <rect x="52" y="34" width="12" height="10" rx="2" fill={f('#fde047')} />
          <text x="58" y="42" textAnchor="middle" className="fill-slate-800 stroke-none text-[6px] font-bold">
            TR
          </text>
          <circle cx="43" cy="60" r="6" fill={f('#3b82f6')} />
          <circle cx="30" cy="81" r="4" fill={f('#1e293b')} />
          <circle cx="70" cy="81" r="4" fill={f('#1e293b')} />
        </svg>
      );
    case 'passport':
      return (
        <svg {...common}>
          <rect x="24" y="16" width="52" height="68" rx="4" fill={f('#dc2626')} />
          <line x1="32" y1="16" x2="32" y2="84" />
          <circle cx="53" cy="48" r="13" fill={f('#fee2e2')} />
          <ellipse cx="53" cy="48" rx="6" ry="13" />
          <line x1="40" y1="48" x2="66" y2="48" />
          <text x="53" y="29" textAnchor="middle" className="fill-slate-800 stroke-none text-[6px] font-bold">
            PASSPORT
          </text>
          <rect x="42" y="68" width="22" height="7" rx="1" fill={f('#fde047')} />
        </svg>
      );
    case 'camera':
      return (
        <svg {...common}>
          <rect x="14" y="30" width="72" height="46" rx="7" fill={f('#475569')} />
          <path d="M34 30 L40 20 H60 L66 30 Z" fill={f('#64748b')} />
          <circle cx="50" cy="53" r="15" fill={f('#cbd5e1')} />
          <circle cx="50" cy="53" r="8" fill={f('#38bdf8')} />
          <rect x="69" y="36" width="10" height="6" rx="1" fill={f('#facc15')} />
        </svg>
      );
    case 'map':
      return (
        <svg {...common}>
          <polygon points="16,24 38,16 38,76 16,84" fill={f('#22c55e')} />
          <polygon points="38,16 62,24 62,84 38,76" fill={f('#93c5fd')} />
          <polygon points="62,24 84,16 84,76 62,84" fill={f('#4ade80')} />
          <path d="M26 68 Q46 58 70 40" strokeDasharray="4 4" />
          <path d="M72 28 C67 28 65 34 72 42 C79 34 77 28 72 28 Z" fill={f('#ef4444')} />
          <circle cx="72" cy="33" r="2" fill={f('#ffffff')} />
        </svg>
      );
    case 'plane':
      return (
        <svg {...common}>
          <g transform="rotate(-18 50 50)">
            <ellipse cx="50" cy="50" rx="36" ry="9" fill={f('#e2e8f0')} />
            <polygon points="36,44 26,18 38,18 52,44" fill={f('#38bdf8')} />
            <polygon points="36,56 26,82 38,82 52,56" fill={f('#38bdf8')} />
            <polygon points="18,44 12,28 22,28 28,44" fill={f('#0284c7')} />
            <circle cx="38" cy="50" r="2" />
            <circle cx="46" cy="50" r="2" />
            <circle cx="54" cy="50" r="2" />
            <circle cx="62" cy="50" r="2" />
            <circle cx="70" cy="50" r="2" />
          </g>
        </svg>
      );

    // Unit 8: Chores
    case 'broom':
      return (
        <svg {...common}>
          <g transform="rotate(20 50 50)">
            <rect x="46" y="10" width="8" height="44" rx="2" fill={f('#b45309')} />
            <polygon points="38,54 62,54 74,84 26,84" fill={f('#facc15')} />
            <line x1="40" y1="62" x2="34" y2="84" />
            <line x1="47" y1="62" x2="45" y2="84" />
            <line x1="53" y1="62" x2="55" y2="84" />
            <line x1="60" y1="62" x2="66" y2="84" />
          </g>
        </svg>
      );
    case 'bucket':
      return (
        <svg {...common}>
          <path d="M24 38 C24 14 76 14 76 38" />
          <polygon points="24,38 76,38 69,82 31,82" fill={f('#3b82f6')} />
          <ellipse cx="50" cy="38" rx="26" ry="6" fill={f('#93c5fd')} />
          <line x1="27" y1="54" x2="73" y2="54" />
        </svg>
      );
    case 'iron':
      return (
        <svg {...common}>
          <path d="M20 70 H80 C80 48 60 40 34 40 L20 70 Z" fill={f('#38bdf8')} />
          <path d="M26 40 V26 H64 L70 48" />
          <rect x="18" y="70" width="64" height="6" rx="2" fill={f('#64748b')} />
          <circle cx="42" cy="56" r="5" fill={f('#facc15')} />
          <path d="M58 82 Q61 86 58 90" />
          <path d="M68 82 Q71 86 68 90" />
        </svg>
      );
    case 'rubbish-bin':
      return (
        <svg {...common}>
          <rect x="24" y="24" width="52" height="8" rx="2" fill={f('#16a34a')} />
          <rect x="42" y="18" width="16" height="6" rx="2" fill={f('#15803d')} />
          <polygon points="28,32 72,32 66,84 34,84" fill={f('#22c55e')} />
          <line x1="41" y1="42" x2="43" y2="74" />
          <line x1="50" y1="42" x2="50" y2="74" />
          <line x1="59" y1="42" x2="57" y2="74" />
        </svg>
      );
    case 'watering-can':
      return (
        <svg {...common}>
          <rect x="28" y="38" width="38" height="38" rx="4" fill={f('#22c55e')} />
          <path d="M28 46 C12 46 12 72 28 72" />
          <path d="M66 56 L82 36" strokeWidth="6" />
          <circle cx="88" cy="48" r="2" fill={f('#38bdf8')} />
          <circle cx="84" cy="56" r="2" fill={f('#38bdf8')} />
          <circle cx="90" cy="60" r="2" fill={f('#38bdf8')} />
          <rect x="38" y="50" width="18" height="12" rx="2" fill={f('#86efac')} />
        </svg>
      );

    // Unit 9: Science
    case 'microscope':
      return (
        <svg {...common}>
          <rect x="22" y="76" width="56" height="8" rx="3" fill={f('#475569')} />
          <path d="M60 76 C76 62 74 36 56 30" strokeWidth="5" />
          <g transform="rotate(-28 46 38)">
            <rect x="38" y="16" width="16" height="38" rx="3" fill={f('#3b82f6')} />
            <rect x="41" y="10" width="10" height="6" fill={f('#1e293b')} />
          </g>
          <line x1="28" y1="60" x2="56" y2="60" strokeWidth="4" />
          <circle cx="58" cy="46" r="5" fill={f('#facc15')} />
        </svg>
      );
    case 'test-tubes':
      return (
        <svg {...common}>
          <rect x="18" y="52" width="64" height="30" rx="2" fill={f('#b45309')} />
          <rect x="26" y="20" width="12" height="54" rx="6" fill={f('#22c55e')} />
          <rect x="44" y="20" width="12" height="54" rx="6" fill={f('#4ade80')} />
          <rect x="62" y="20" width="12" height="54" rx="6" fill={f('#16a34a')} />
          <line x1="22" y1="20" x2="42" y2="20" />
          <line x1="40" y1="20" x2="60" y2="20" />
          <line x1="58" y1="20" x2="78" y2="20" />
          <rect x="18" y="52" width="64" height="7" fill={f('#d97706')} />
          <circle cx="32" cy="64" r="2" />
          <circle cx="68" cy="67" r="2" />
        </svg>
      );
    case 'magnet':
      return (
        <svg {...common}>
          <path d="M26 24 V54 C26 70 36 80 50 80 C64 80 74 70 74 54 V24 H60 V54 C60 61 56 66 50 66 C44 66 40 61 40 54 V24 Z" fill={f('#ef4444')} />
          <path d="M50 80 C64 80 74 70 74 54 V24 H60 V54 C60 61 56 66 50 66 Z" fill={f('#3b82f6')} />
          <rect x="26" y="24" width="14" height="12" fill={f('#e2e8f0')} />
          <rect x="60" y="24" width="14" height="12" fill={f('#e2e8f0')} />
          <text x="33" y="33" textAnchor="middle" className="fill-slate-800 stroke-none text-[8px] font-bold">N</text>
          <text x="67" y="33" textAnchor="middle" className="fill-slate-800 stroke-none text-[8px] font-bold">S</text>
          <path d="M36 16 Q50 8 64 16" strokeDasharray="3 3" />
        </svg>
      );
    case 'light-bulb':
      return (
        <svg {...common}>
          <path d="M50 22 C34 22 26 35 26 46 C26 57 36 62 38 70 H62 C64 62 74 57 74 46 C74 35 66 22 50 22 Z" fill={f('#fde047')} />
          <rect x="40" y="70" width="20" height="12" rx="2" fill={f('#94a3b8')} />
          <line x1="40" y1="76" x2="60" y2="76" />
          <line x1="44" y1="82" x2="56" y2="86" />
          <path d="M44 70 V54 Q50 48 56 54 V70" />
          <line x1="50" y1="8" x2="50" y2="15" />
          <line x1="22" y1="20" x2="28" y2="25" />
          <line x1="78" y1="20" x2="72" y2="25" />
          <line x1="12" y1="45" x2="19" y2="45" />
          <line x1="88" y1="45" x2="81" y2="45" />
        </svg>
      );
    case 'telescope':
      return (
        <svg {...common}>
          <g transform="rotate(-32 50 44)">
            <rect x="20" y="38" width="58" height="12" rx="2" fill={f('#38bdf8')} />
            <rect x="72" y="35" width="8" height="18" rx="1" fill={f('#1e293b')} />
            <rect x="14" y="40" width="8" height="8" rx="1" fill={f('#64748b')} />
          </g>
          <line x1="50" y1="48" x2="34" y2="84" strokeWidth="3.5" />
          <line x1="50" y1="48" x2="66" y2="84" strokeWidth="3.5" />
          <line x1="50" y1="48" x2="50" y2="84" strokeWidth="3" />
          <circle cx="24" cy="24" r="3" fill={f('#facc15')} />
          <circle cx="76" cy="20" r="3.5" fill={f('#facc15')} />
        </svg>
      );

    // Unit 10: Natural Forces
    case 'volcano':
      return (
        <svg {...common}>
          <polygon points="16,80 42,38 58,38 84,80" fill={f('#92400e')} />
          <path d="M42 38 L46 56 L50 42 L56 62 L58 38 Z" fill={f('#ef4444')} />
          <circle cx="48" cy="28" r="7" fill={f('#cbd5e1')} />
          <circle cx="58" cy="22" r="6" fill={f('#94a3b8')} />
          <circle cx="42" cy="18" r="5" fill={f('#e2e8f0')} />
        </svg>
      );
    case 'tornado':
      return (
        <svg {...common}>
          <ellipse cx="50" cy="22" rx="30" ry="6" fill={f('#cbd5e1')} />
          <ellipse cx="50" cy="34" rx="24" ry="5" fill={f('#94a3b8')} />
          <ellipse cx="50" cy="46" rx="18" ry="4.5" fill={f('#cbd5e1')} />
          <ellipse cx="50" cy="57" rx="13" ry="4" fill={f('#94a3b8')} />
          <ellipse cx="50" cy="67" rx="9" ry="3" fill={f('#cbd5e1')} />
          <ellipse cx="50" cy="76" rx="5" ry="2.5" fill={f('#64748b')} />
          <line x1="16" y1="80" x2="84" y2="80" />
          <rect x="20" y="54" width="7" height="7" fill={f('#b45309')} />
          <rect x="74" y="60" width="7" height="7" fill={f('#f97316')} />
        </svg>
      );
    case 'flood':
      return (
        <svg {...common}>
          <path d="M26 24 C20 24 20 14 28 14 C32 6 48 6 52 14 C62 12 68 20 62 26 H26 Z" fill={f('#94a3b8')} />
          <polygon points="32,48 50,34 68,48" fill={f('#ef4444')} />
          <rect x="36" y="48" width="28" height="20" fill={f('#fde68a')} />
          <rect x="40" y="52" width="7" height="7" fill={f('#facc15')} />
          <rect x="53" y="52" width="7" height="7" fill={f('#facc15')} />
          <path d="M12 64 Q24 58 36 64 T60 64 T88 64 L88 84 H12 Z" fill={f('#3b82f6')} />
          <line x1="34" y1="30" x2="31" y2="36" />
          <line x1="48" y1="30" x2="45" y2="36" />
          <line x1="60" y1="30" x2="57" y2="36" />
        </svg>
      );
    case 'earthquake':
      return (
        <svg {...common}>
          <g transform="rotate(-12 40 50)">
            <rect x="24" y="20" width="24" height="54" rx="2" fill={f('#cbd5e1')} />
            <rect x="29" y="28" width="5" height="6" fill={f('#facc15')} />
            <rect x="38" y="28" width="5" height="6" fill={f('#facc15')} />
            <rect x="29" y="40" width="5" height="6" fill={f('#facc15')} />
            <rect x="38" y="40" width="5" height="6" fill={f('#facc15')} />
            <rect x="29" y="52" width="5" height="6" fill={f('#facc15')} />
            <rect x="38" y="52" width="5" height="6" fill={f('#facc15')} />
          </g>
          <path d="M14 78 H48 L52 72 L58 84 L62 78 H86" fill={f('#92400e')} />
          <path d="M62 48 L67 42 L72 50 L77 38" className="stroke-red-600" />
        </svg>
      );
    case 'wildfire':
      return (
        <svg {...common}>
          <polygon points="18,74 30,36 42,74" fill={f('#16a34a')} />
          <path
            d="M32 76 C30 56 42 46 46 28 C52 38 56 42 58 20 C68 38 78 52 76 76 Z"
            fill={f('#f97316')}
          />
          <path
            d="M42 76 C42 64 50 56 54 44 C60 54 66 64 64 76 Z"
            fill={f('#facc15')}
          />
          <line x1="16" y1="76" x2="84" y2="76" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="50" cy="50" r="28" fill={filled ? targetFill || '#38bdf8' : 'none'} />
          <text x="50" y="55" textAnchor="middle" className="fill-slate-700 stroke-none text-xs font-bold">
            ?
          </text>
        </svg>
      );
  }
}

export function KesifMcqDiagram({ type }: { type: KesifMcqDiagramType }) {
  const boxCls =
    'w-full max-w-[210px] mx-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 p-3 flex items-center justify-center';
  switch (type) {
    case 'rect-panel':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 180 110" className="w-44 h-28">
            <rect x="28" y="20" width="96" height="62" fill="#fef3c7" stroke="#0f172a" strokeWidth="2.5" />
            <text x="76" y="100" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
              84 cm
            </text>
            <text x="148" y="55" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[12px] font-bold">
              60 cm
            </text>
          </svg>
        </div>
      );
    case 'bacteria-tree':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 160 115" className="w-40 h-28">
            <line x1="80" y1="22" x2="50" y2="55" stroke="#334155" strokeWidth="2" />
            <line x1="80" y1="22" x2="110" y2="55" stroke="#334155" strokeWidth="2" />
            <line x1="50" y1="55" x2="32" y2="85" stroke="#334155" strokeWidth="2" />
            <line x1="50" y1="55" x2="66" y2="85" stroke="#334155" strokeWidth="2" />
            <line x1="110" y1="55" x2="94" y2="85" stroke="#334155" strokeWidth="2" />
            <line x1="110" y1="55" x2="128" y2="85" stroke="#334155" strokeWidth="2" />
            <circle cx="80" cy="22" r="10" fill="#86efac" stroke="#0f172a" strokeWidth="2" />
            <circle cx="50" cy="55" r="10" fill="#86efac" stroke="#0f172a" strokeWidth="2" />
            <circle cx="110" cy="55" r="10" fill="#86efac" stroke="#0f172a" strokeWidth="2" />
            <circle cx="32" cy="85" r="9" fill="#86efac" stroke="#0f172a" strokeWidth="2" />
            <circle cx="66" cy="85" r="9" fill="#86efac" stroke="#0f172a" strokeWidth="2" />
            <circle cx="94" cy="85" r="9" fill="#86efac" stroke="#0f172a" strokeWidth="2" />
            <circle cx="128" cy="85" r="9" fill="#86efac" stroke="#0f172a" strokeWidth="2" />
            <text x="80" y="109" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[11px] font-bold">
              2⁰ → 2¹ → 2² ...
            </text>
          </svg>
        </div>
      );
    case 'two-squares':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 180 110" className="w-44 h-28">
            <rect x="28" y="42" width="46" height="46" fill="#fed7aa" stroke="#0f172a" strokeWidth="2.5" />
            <rect x="74" y="24" width="64" height="64" fill="#bae6fd" stroke="#0f172a" strokeWidth="2.5" />
            <text x="51" y="69" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">18 cm²</text>
            <text x="106" y="60" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">32 cm²</text>
          </svg>
        </div>
      );
    case 'line-pages':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 180 115" className="w-44 h-28">
            <line x1="28" y1="15" x2="28" y2="92" stroke="#334155" strokeWidth="2" />
            <line x1="28" y1="92" x2="165" y2="92" stroke="#334155" strokeWidth="2" />
            {[20, 30, 40, 50].map((v, i) => (
              <g key={v}>
                <line x1="28" y1={78 - i * 16} x2="160" y2={78 - i * 16} stroke="#cbd5e1" strokeDasharray="3 3" />
                <text x="22" y={82 - i * 16} textAnchor="end" className="fill-slate-600 dark:fill-slate-300 text-[8px] font-semibold">
                  {v}
                </text>
              </g>
            ))}
            <polyline points="42,78 70,54 98,62 126,30 154,46" fill="none" stroke="#ef4444" strokeWidth="3" />
            {[
              [42, 78, 'Pzt'],
              [70, 54, 'Sal'],
              [98, 62, 'Çar'],
              [126, 30, 'Per'],
              [154, 46, 'Cum'],
            ].map(([cx, cy, label]) => (
              <g key={label as string}>
                <circle cx={cx as number} cy={cy as number} r="4" fill="#ef4444" stroke="#fff" strokeWidth="1.5" />
                <text x={cx as number} y="106" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[8.5px] font-semibold">
                  {label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );
    case 'marble-bag':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 150 120" className="w-36 h-28">
            <rect x="52" y="14" width="46" height="10" rx="3" fill="#d6d3d1" stroke="#0f172a" strokeWidth="2.5" />
            <path d="M36 24 H114 C128 50 126 102 106 106 H44 C24 102 22 50 36 24 Z" fill="#fef3c7" stroke="#0f172a" strokeWidth="2.5" />
            <circle cx="52" cy="84" r="9" fill="#ef4444" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="72" cy="88" r="9" fill="#ef4444" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="94" cy="84" r="9" fill="#ef4444" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="58" cy="64" r="9" fill="#3b82f6" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="80" cy="66" r="9" fill="#ef4444" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="100" cy="62" r="9" fill="#3b82f6" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="48" cy="46" r="8" fill="#ef4444" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="76" cy="44" r="10" fill="#22c55e" stroke="#0f172a" strokeWidth="1.5" />
            <text x="76" y="48" textAnchor="middle" className="fill-white text-[11px] font-bold">?</text>
            <circle cx="98" cy="42" r="8" fill="#3b82f6" stroke="#0f172a" strokeWidth="1.5" />
          </svg>
        </div>
      );
    case 'garden-diff':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 180 100" className="w-44 h-24">
            <rect x="20" y="24" width="44" height="44" fill="#86efac" stroke="#0f172a" strokeWidth="2.5" />
            <text x="12" y="50" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-bold">x</text>
            <text x="42" y="82" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-bold">x</text>
            <rect x="92" y="34" width="70" height="28" fill="#6ee7b7" stroke="#0f172a" strokeWidth="2.5" />
            <text x="80" y="52" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-bold">x-3</text>
            <text x="127" y="76" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-bold">x + 3</text>
          </svg>
        </div>
      );
    case 'taxi-graph':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 170 110" className="w-44 h-28">
            <line x1="34" y1="14" x2="34" y2="88" stroke="#334155" strokeWidth="2" />
            <line x1="34" y1="88" x2="152" y2="88" stroke="#334155" strokeWidth="2" />
            <line x1="34" y1="74" x2="140" y2="26" stroke="#3b82f6" strokeWidth="3" />
            <text x="29" y="78" textAnchor="end" className="fill-slate-700 dark:fill-slate-300 text-[8.5px] font-bold">20</text>
            <text x="29" y="56" textAnchor="end" className="fill-slate-700 dark:fill-slate-300 text-[8.5px] font-bold">50</text>
            <text x="29" y="34" textAnchor="end" className="fill-slate-700 dark:fill-slate-300 text-[8.5px] font-bold">80</text>
            <text x="72" y="101" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[8.5px] font-bold">2</text>
            <text x="112" y="101" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[8.5px] font-bold">4 km</text>
            <text x="38" y="16" className="fill-slate-700 dark:fill-slate-300 text-[8.5px] font-bold">TL</text>
          </svg>
        </div>
      );
    case 'elevator':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 140 120" className="w-36 h-28">
            <rect x="28" y="20" width="84" height="88" rx="4" fill="#f1f5f9" stroke="#0f172a" strokeWidth="2.5" />
            <text x="70" y="14" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-bold">
              en fazla 600 kg
            </text>
            <circle cx="52" cy="48" r="8" fill="#fde047" stroke="#0f172a" strokeWidth="2" />
            <rect x="44" y="58" width="16" height="32" rx="6" fill="#3b82f6" stroke="#0f172a" strokeWidth="2" />
            <rect x="74" y="84" width="15" height="16" fill="#d97706" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="90" y="84" width="15" height="16" fill="#d97706" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="82" y="68" width="15" height="16" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" />
          </svg>
        </div>
      );
    case 'ladder-wall':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 160 115" className="w-40 h-28">
            <rect x="122" y="16" width="12" height="80" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2" />
            <line x1="20" y1="96" x2="144" y2="96" stroke="#0f172a" strokeWidth="3" />
            <line x1="68" y1="96" x2="122" y2="24" stroke="#b45309" strokeWidth="5" />
            <text x="80" y="54" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-bold">6,5 m</text>
            <text x="95" y="110" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-bold">2,5 m</text>
            <text x="145" y="62" className="fill-red-600 text-[14px] font-bold">?</text>
          </svg>
        </div>
      );
    case 'tree-shadow':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 180 115" className="w-44 h-28">
            <circle cx="152" cy="22" r="10" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
            <circle cx="38" cy="60" r="5" fill="#fca5a5" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="33" y="66" width="10" height="24" rx="3" fill="#ef4444" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="122" y="62" width="10" height="28" fill="#92400e" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="127" cy="48" r="18" fill="#22c55e" stroke="#0f172a" strokeWidth="2" />
            <line x1="18" y1="90" x2="162" y2="90" stroke="#0f172a" strokeWidth="2.5" />
            <text x="16" y="79" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-bold">1,6 m</text>
            <text x="58" y="104" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-bold">2 m</text>
            <text x="108" y="104" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-bold">10 m</text>
          </svg>
        </div>
      );
    case 'coord-k':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 140 120" className="w-36 h-28">
            {Array.from({ length: 9 }).map((_, i) => (
              <g key={i}>
                <line x1={22 + i * 12} y1={14} x2={22 + i * 12} y2={110} stroke="#cbd5e1" strokeWidth="1" />
                <line x1={22} y1={14 + i * 12} x2={118} y2={14 + i * 12} stroke="#cbd5e1" strokeWidth="1" />
              </g>
            ))}
            <line x1="70" y1="10" x2="70" y2="112" stroke="#0f172a" strokeWidth="2" />
            <line x1="18" y1="62" x2="122" y2="62" stroke="#0f172a" strokeWidth="2" />
            <circle cx="118" cy="38" r="4" fill="#ef4444" stroke="#0f172a" strokeWidth="1.5" />
            <text x="116" y="30" textAnchor="end" className="fill-red-600 text-[10px] font-bold">K(4,2)</text>
          </svg>
        </div>
      );
    case 'cylinder-glass':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 180 115" className="w-44 h-28">
            <rect x="28" y="22" width="54" height="70" rx="6" fill="#bae6fd" stroke="#0f172a" strokeWidth="2.5" />
            <ellipse cx="55" cy="22" rx="27" ry="6" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2" />
            <text x="55" y="108" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-bold">r=10, h=30</text>
            <rect x="112" y="56" width="32" height="36" rx="4" fill="#fecdd3" stroke="#0f172a" strokeWidth="2" />
            <ellipse cx="128" cy="56" rx="16" ry="4" fill="#ffe4e6" stroke="#0f172a" strokeWidth="1.8" />
            <text x="128" y="108" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-bold">r=5, h=12</text>
          </svg>
        </div>
      );
    case 'book-dict':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 120 110" className="w-28 h-24">
            <rect x="26" y="14" width="68" height="82" rx="6" fill="#e11d48" stroke="#0f172a" strokeWidth="3" />
            <rect x="34" y="14" width="8" height="82" fill="#be123c" />
            <text x="65" y="42" textAnchor="middle" className="fill-white text-[9px] font-bold">SÖZLÜK</text>
            <text x="65" y="72" textAnchor="middle" className="fill-white text-[26px] font-extrabold">Aa</text>
          </svg>
        </div>
      );
    case 'chat-bubbles':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 150 100" className="w-36 h-24">
            <rect x="16" y="14" width="70" height="36" rx="10" fill="#93c5fd" stroke="#0f172a" strokeWidth="2.5" />
            <text x="51" y="37" textAnchor="middle" className="fill-slate-900 text-[18px] font-bold">...</text>
            <rect x="64" y="44" width="70" height="38" rx="10" fill="#fde047" stroke="#0f172a" strokeWidth="2.5" />
            <text x="99" y="69" textAnchor="middle" className="fill-slate-900 text-[18px] font-bold">?</text>
          </svg>
        </div>
      );
    case 'envelope':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 150 100" className="w-36 h-24">
            <rect x="22" y="20" width="106" height="62" rx="5" fill="#fef3c7" stroke="#0f172a" strokeWidth="2.5" />
            <path d="M22 24 L75 56 L128 24" fill="none" stroke="#0f172a" strokeWidth="2.5" />
            <circle cx="110" cy="36" r="8" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
          </svg>
        </div>
      );
    case 'feather-ink':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 140 105" className="w-36 h-24">
            <path d="M40 72 C48 34 80 18 104 16 C92 42 74 60 40 72 Z" fill="#fef9c3" stroke="#0f172a" strokeWidth="2.5" />
            <rect x="22" y="66" width="32" height="24" rx="4" fill="#312e81" stroke="#0f172a" strokeWidth="2.5" />
            <text x="98" y="84" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[12px] font-extrabold">
              yaz!
            </text>
          </svg>
        </div>
      );
    case 'sun':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 120 120" className="w-28 h-28">
            <circle cx="60" cy="60" r="24" fill="#facc15" stroke="#0f172a" strokeWidth="3" />
            {Array.from({ length: 8 }).map((_, i) => {
              const a = (i * Math.PI) / 4;
              return (
                <line
                  key={i}
                  x1={60 + Math.cos(a) * 32}
                  y1={60 + Math.sin(a) * 32}
                  x2={60 + Math.cos(a) * 44}
                  y2={60 + Math.sin(a) * 44}
                  stroke="#f59e0b"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              );
            })}
            <circle cx="52" cy="56" r="2.5" fill="#0f172a" />
            <circle cx="68" cy="56" r="2.5" fill="#0f172a" />
            <path d="M51 66 Q60 74 69 66" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'newspaper':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 140 105" className="w-36 h-24">
            <rect x="24" y="14" width="92" height="76" rx="5" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.5" />
            <text x="70" y="31" textAnchor="middle" className="fill-slate-900 text-[11px] font-black">
              GAZETE
            </text>
            <rect x="34" y="40" width="32" height="24" fill="#93c5fd" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="74" y1="44" x2="106" y2="44" stroke="#64748b" strokeWidth="3" />
            <line x1="74" y1="53" x2="106" y2="53" stroke="#64748b" strokeWidth="3" />
            <line x1="74" y1="62" x2="98" y2="62" stroke="#64748b" strokeWidth="3" />
            <line x1="34" y1="74" x2="106" y2="74" stroke="#94a3b8" strokeWidth="3" />
          </svg>
        </div>
      );
    case 'runner':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 120 110" className="w-28 h-24">
            <circle cx="64" cy="24" r="9" fill="#fde68a" stroke="#0f172a" strokeWidth="2.5" />
            <line x1="60" y1="33" x2="54" y2="62" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" />
            <line x1="58" y1="42" x2="40" y2="50" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
            <line x1="58" y1="42" x2="78" y2="44" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
            <line x1="54" y1="62" x2="40" y2="86" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
            <line x1="54" y1="62" x2="72" y2="82" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
            <line x1="16" y1="40" x2="32" y2="40" stroke="#94a3b8" strokeWidth="2" />
            <line x1="12" y1="52" x2="28" y2="52" stroke="#94a3b8" strokeWidth="2" />
            <text x="60" y="102" textAnchor="middle" className="fill-rose-700 text-[10px] font-bold">koşarak</text>
          </svg>
        </div>
      );
    case 'train-mini':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 180 95" className="w-44 h-24">
            <rect x="14" y="42" width="38" height="24" rx="3" fill="#fde68a" stroke="#0f172a" strokeWidth="2" />
            <text x="33" y="57" textAnchor="middle" className="fill-slate-900 text-[8px] font-bold">özne</text>
            <rect x="58" y="42" width="38" height="24" rx="3" fill="#bfdbfe" stroke="#0f172a" strokeWidth="2" />
            <text x="77" y="57" textAnchor="middle" className="fill-slate-900 text-[8px] font-bold">nesne</text>
            <rect x="102" y="34" width="54" height="32" rx="4" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
            <text x="129" y="54" textAnchor="middle" className="fill-white text-[9px] font-bold">yüklem</text>
            <rect x="136" y="16" width="12" height="18" fill="#1e293b" />
            <circle cx="24" cy="70" r="5" fill="#1e293b" />
            <circle cx="42" cy="70" r="5" fill="#1e293b" />
            <circle cx="68" cy="70" r="5" fill="#1e293b" />
            <circle cx="86" cy="70" r="5" fill="#1e293b" />
            <circle cx="116" cy="70" r="6" fill="#1e293b" />
            <circle cx="144" cy="70" r="6" fill="#1e293b" />
          </svg>
        </div>
      );
    case 'signpost':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 150 110" className="w-36 h-24">
            <rect x="70" y="16" width="10" height="80" fill="#78350f" stroke="#0f172a" strokeWidth="2" />
            <polygon points="36,24 114,24 126,37 114,50 36,50" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
            <text x="77" y="41" textAnchor="middle" className="fill-slate-900 text-[10px] font-bold">basit</text>
            <polygon points="114,56 36,56 24,69 36,82 114,82" fill="#4ade80" stroke="#0f172a" strokeWidth="2" />
            <text x="73" y="73" textAnchor="middle" className="fill-slate-900 text-[10px] font-bold">birleşik</text>
          </svg>
        </div>
      );
    case 'pencil':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 130 100" className="w-32 h-24">
            <g transform="rotate(-35 65 50)">
              <rect x="30" y="40" width="60" height="18" fill="#facc15" stroke="#0f172a" strokeWidth="2.5" />
              <rect x="18" y="40" width="12" height="18" fill="#f472b6" stroke="#0f172a" strokeWidth="2.5" />
              <polygon points="90,40 112,49 90,58" fill="#fde68a" stroke="#0f172a" strokeWidth="2.5" />
              <polygon points="104,46 112,49 104,52" fill="#0f172a" />
            </g>
          </svg>
        </div>
      );
    case 'punct-four':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 120 110" className="w-28 h-24">
            <circle cx="38" cy="34" r="20" fill="#93c5fd" stroke="#0f172a" strokeWidth="2.5" />
            <text x="38" y="40" textAnchor="middle" className="fill-slate-900 text-[22px] font-black">.</text>
            <circle cx="82" cy="34" r="20" fill="#fde047" stroke="#0f172a" strokeWidth="2.5" />
            <text x="82" y="42" textAnchor="middle" className="fill-slate-900 text-[22px] font-black">,</text>
            <circle cx="38" cy="78" r="20" fill="#86efac" stroke="#0f172a" strokeWidth="2.5" />
            <text x="38" y="86" textAnchor="middle" className="fill-slate-900 text-[22px] font-black">?</text>
            <circle cx="82" cy="78" r="20" fill="#fca5a5" stroke="#0f172a" strokeWidth="2.5" />
            <text x="82" y="86" textAnchor="middle" className="fill-slate-900 text-[22px] font-black">!</text>
          </svg>
        </div>
      );
    case 'traffic-light':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 140 120" className="w-36 h-28">
            <rect x="65" y="86" width="10" height="24" fill="#334155" />
            <rect x="46" y="14" width="48" height="76" rx="12" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
            <circle cx="70" cy="32" r="10" fill="#ef4444" />
            <circle cx="70" cy="54" r="10" fill="#facc15" />
            <circle cx="70" cy="76" r="10" fill="#22c55e" />
            <text x="40" y="36" textAnchor="end" className="fill-red-600 text-[10px] font-bold">bozuk</text>
            <text x="40" y="80" textAnchor="end" className="fill-emerald-600 text-[10px] font-bold">doğru</text>
          </svg>
        </div>
      );
    case 'books-bar':
      return (
        <div className={boxCls}>
          <svg viewBox="0 0 180 115" className="w-44 h-28">
            <text x="95" y="14" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-bold">
              Okunan kitap sayısı
            </text>
            <line x1="34" y1="22" x2="34" y2="92" stroke="#334155" strokeWidth="2" />
            <line x1="34" y1="92" x2="162" y2="92" stroke="#334155" strokeWidth="2" />
            {[0, 5, 10, 15, 20].map((val) => {
              const y = 92 - val * 3.2;
              return (
                <g key={val}>
                  <line x1="31" y1={y} x2="34" y2={y} stroke="#334155" strokeWidth="1.5" />
                  <text x="29" y={y + 3} textAnchor="end" className="fill-slate-700 dark:fill-slate-300 text-[8px] font-semibold">
                    {val}
                  </text>
                </g>
              );
            })}
            {[
              { label: 'Eki', val: 12, color: '#3b82f6', x: 46 },
              { label: 'Kas', val: 18, color: '#ef4444', x: 76 },
              { label: 'Ara', val: 9, color: '#facc15', x: 106 },
              { label: 'Oca', val: 15, color: '#22c55e', x: 136 },
            ].map((b) => (
              <g key={b.label}>
                <rect x={b.x} y={92 - b.val * 3.2} width="20" height={b.val * 3.2} fill={b.color} stroke="#0f172a" strokeWidth="1.5" />
                <text x={b.x + 10} y="105" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[9px] font-semibold">
                  {b.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );
    default:
      return null;
  }
}
