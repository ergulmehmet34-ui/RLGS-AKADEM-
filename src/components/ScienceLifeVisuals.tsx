import { useEffect, useRef, useState } from 'react';
import {
  Beaker,
  Eye,
  HeartPulse,
  Music,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Sprout,
  Sun,
  Timer,
  Volume2,
} from 'lucide-react';
import { ScienceBadgeId } from '../data/scienceLife';

interface BadgeEmblemProps {
  badgeId: ScienceBadgeId | 'grand-explorer';
  earned: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function ScienceBadgeEmblem({
  badgeId,
  earned,
  size = 'md',
}: BadgeEmblemProps) {
  const colorMap: Record<ScienceBadgeId | 'grand-explorer', { fill: string; ring: string; icon: string }> = {
    'mutfak-kimyacisi': { fill: '#be185d', ring: '#f472b6', icon: '#be185d' },
    'kuvvet-ustasi': { fill: '#ea580c', ring: '#fb923c', icon: '#ea580c' },
    'isik-ve-ses-avcisi': { fill: '#6d28d9', ring: '#a78bfa', icon: '#6d28d9' },
    'canli-bilimci': { fill: '#15803d', ring: '#4ade80', icon: '#15803d' },
    'gokyuzu-kasifi': { fill: '#1d4ed8', ring: '#60a5fa', icon: '#1d4ed8' },
    'grand-explorer': { fill: '#d97706', ring: '#facc15', icon: '#b45309' },
  };

  const c = colorMap[badgeId];
  const dim = size === 'sm' ? 'h-12 w-12' : size === 'lg' ? 'h-24 w-24' : 'h-16 w-16';

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center ${dim} ${
        earned ? 'opacity-100' : 'opacity-40 grayscale'
      }`}
    >
      <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
        <circle cx="40" cy="40" r="35" fill={c.fill} />
        <circle
          cx="40"
          cy="40"
          r="30"
          fill="none"
          stroke={c.ring}
          strokeWidth="3"
          strokeDasharray="6 4"
        />
        <circle cx="40" cy="40" r="24" fill="#ffffff" />

        {badgeId === 'mutfak-kimyacisi' && (
          <g>
            <path d="M29 27 L31 52 L49 52 L51 27 Z" fill="none" stroke={c.icon} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M30.5 39 L49.5 39 L48.5 51 L31.5 51 Z" fill="#f472b6" />
          </g>
        )}

        {badgeId === 'kuvvet-ustasi' && (
          <g>
            <circle cx="30" cy="40" r="5" fill="#fb923c" stroke={c.icon} strokeWidth="2.2" />
            <line x1="36" y1="40" x2="50" y2="40" stroke={c.icon} strokeWidth="3" strokeLinecap="round" />
            <path d="M46 34 L54 40 L46 46" fill="none" stroke={c.icon} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {badgeId === 'isik-ve-ses-avcisi' && (
          <g>
            <path d="M37 49 L37 30 L49 27 L49 46" fill="none" stroke={c.icon} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="34" cy="49" r="3.8" fill={c.icon} />
            <circle cx="46" cy="46" r="3.8" fill={c.icon} />
          </g>
        )}

        {badgeId === 'canli-bilimci' && (
          <g>
            <line x1="40" y1="53" x2="40" y2="33" stroke={c.icon} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M40 41 C31 41, 27 33, 30 28 C35 28, 40 33, 40 41 Z" fill="#4ade80" stroke={c.icon} strokeWidth="2" />
            <path d="M40 37 C49 37, 53 29, 50 24 C45 24, 40 29, 40 37 Z" fill="#86efac" stroke={c.icon} strokeWidth="2" />
          </g>
        )}

        {badgeId === 'gokyuzu-kasifi' && (
          <g>
            <circle cx="40" cy="40" r="10" fill="#fde047" stroke={c.icon} strokeWidth="2.2" />
            <ellipse
              cx="40"
              cy="40"
              rx="18"
              ry="6"
              fill="none"
              stroke={c.icon}
              strokeWidth="2.5"
              transform="rotate(-22 40 40)"
            />
          </g>
        )}

        {badgeId === 'grand-explorer' && (
          <g>
            <path
              d="M40 24 L44.2 33.4 L54.4 34.4 L46.7 41.2 L48.9 51.2 L40 46 L31.1 51.2 L33.3 41.2 L25.6 34.4 L35.8 33.4 Z"
              fill="#facc15"
              stroke={c.icon}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </g>
        )}
      </svg>
    </div>
  );
}

interface ExperimentStageProps {
  experimentId: number;
  accentHex: string;
}

export default function ExperimentStage({
  experimentId,
  accentHex,
}: ExperimentStageProps) {
  const [playing, setPlaying] = useState(true);
  const [replayKey, setReplayKey] = useState(0);

  // Interactive states for standout experiments
  const [phChoice, setPhChoice] = useState<'lahana' | 'limon' | 'karbonat' | 'sabun'>('lahana');
  const [balloonPoured, setBalloonPoured] = useState(false);
  const [densityItem, setDensityItem] = useState<'both' | 'grape' | 'cap'>('both');
  const [rocketPower, setRocketPower] = useState<'low' | 'high'>('high');
  const [rocketLaunched, setRocketLaunched] = useState(false);
  const [waterLevel, setWaterLevel] = useState(80);
  const [activeNote, setActiveNote] = useState<number | null>(null);
  const [pulsePhase, setPulsePhase] = useState<'idle' | 'counting' | 'jumping'>('idle');
  const [timerLeft, setTimerLeft] = useState(0);
  const [countedBeats, setCountedBeats] = useState('');
  const [blindGap, setBlindGap] = useState(180);
  const [reflexState, setReflexState] = useState<'idle' | 'waiting' | 'go' | 'result' | 'early'>('idle');
  const [reflexMs, setReflexMs] = useState<number | null>(null);
  const [shadowTime, setShadowTime] = useState<'sabah' | 'ogle' | 'ikindi'>('ogle');
  const [moonPhaseIdx, setMoonPhaseIdx] = useState(1);
  const [craterHeight, setCraterHeight] = useState<20 | 100>(100);
  const [paperState, setPaperState] = useState<'flat-vs-ball' | 'both-ball'>('flat-vs-ball');
  const [bridgeFolded, setBridgeFolded] = useState(true);
  const [phoneTight, setPhoneTight] = useState(true);
  const [spoonSide, setSpoonSide] = useState<'concave' | 'convex'>('concave');
  const [coinMode, setCoinMode] = useState<'fast' | 'slow'>('fast');
  const [beanDay, setBeanDay] = useState(10);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const reflexStartRef = useRef<number>(0);
  const reflexTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setPlaying(true);
    setBalloonPoured(false);
    setRocketLaunched(false);
    setPulsePhase('idle');
    setTimerLeft(0);
    setReflexState('idle');
    setReflexMs(null);
    if (reflexTimeoutRef.current) {
      window.clearTimeout(reflexTimeoutRef.current);
      reflexTimeoutRef.current = null;
    }
  }, [experimentId]);

  useEffect(() => {
    if (pulsePhase === 'idle' || timerLeft <= 0) {
      if (timerLeft === 0 && pulsePhase !== 'idle') {
        setPulsePhase('idle');
      }
      return;
    }
    const id = window.setInterval(() => {
      setTimerLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [pulsePhase, timerLeft]);

  useEffect(() => {
    return () => {
      if (reflexTimeoutRef.current) {
        window.clearTimeout(reflexTimeoutRef.current);
      }
    };
  }, []);

  const playGlassNote = (idx: number) => {
    // More water = slower vibration = lower pitch
    const freqs = [523.25, 493.88, 440.0, 392.0, 329.63];
    setActiveNote(idx);
    window.setTimeout(() => setActiveNote(null), 260);
    try {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtor) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtor();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freqs[idx], ctx.currentTime);
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.58);
    } catch {
      // Ignore Web Audio blocks
    }
  };

  const startReflexTest = () => {
    if (reflexTimeoutRef.current) window.clearTimeout(reflexTimeoutRef.current);
    setReflexMs(null);
    setReflexState('waiting');
    const delay = 1200 + Math.random() * 2000;
    reflexTimeoutRef.current = window.setTimeout(() => {
      reflexStartRef.current = performance.now();
      setReflexState('go');
    }, delay);
  };

  const handleReflexTap = () => {
    if (reflexState === 'waiting') {
      if (reflexTimeoutRef.current) window.clearTimeout(reflexTimeoutRef.current);
      setReflexState('early');
      return;
    }
    if (reflexState === 'go') {
      const elapsed = Math.round(performance.now() - reflexStartRef.current);
      setReflexMs(elapsed);
      setReflexState('result');
    }
  };

  const handleReset = () => {
    setReplayKey((k) => k + 1);
    setBalloonPoured(false);
    setRocketLaunched(false);
    setPulsePhase('idle');
    setTimerLeft(0);
    setReflexState('idle');
    setReflexMs(null);
    setPlaying(true);
  };

  const showReplayControls = ![19, 20, 22].includes(experimentId);

  const phColors: Record<typeof phChoice, { fill: string; label: string; kind: string }> = {
    lahana: { fill: '#7e22ce', label: 'Mor lahana suyu', kind: 'Doğal (nötr)' },
    limon: { fill: '#ec4899', label: 'Limon suyu eklendi', kind: 'Asit · Pembe' },
    karbonat: { fill: '#2563eb', label: 'Karbonat eklendi', kind: 'Baz · Mavi' },
    sabun: { fill: '#10b981', label: 'Sabunlu su eklendi', kind: 'Baz · Yeşil' },
  };

  const moonNames = ['Yeni Ay', 'Hilal', 'İlk Dördün', 'Şişkin Ay', 'Dolunay'];

  const approxCmFromMs = (ms: number) => {
    const sec = ms / 1000;
    return Math.min(35, Math.round(0.5 * 981 * sec * sec * 10) / 10);
  };

  const bpmValue =
    countedBeats.trim() !== '' && !Number.isNaN(Number(countedBeats))
      ? Math.round(Number(countedBeats) * 2)
      : null;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/70">
      {/* Stage header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: accentHex }}
            aria-hidden="true"
          />
          <span>Canlı Deney Sahnesi · #{experimentId}</span>
        </div>
        {showReplayControls && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex h-8 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {playing ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Durdur</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Oynat</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Sahneyi sıfırla"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Stage canvas */}
      <div
        key={replayKey}
        className={`relative flex min-h-[250px] flex-col items-center justify-center p-5 ${
          playing ? '' : 'sl-paused'
        }`}
      >
        {/* 1. Renk Değiştiren Su */}
        {experimentId === 1 && (
          <div className="flex w-full max-w-md flex-col items-center gap-4">
            <svg viewBox="0 0 360 150" className="h-36 w-full" aria-label="Mor lahana pH deneyi">
              <rect x="10" y="130" width="340" height="8" rx="4" fill="#cbd5e1" />
              {(['lahana', 'limon', 'karbonat', 'sabun'] as const).map((item, i) => {
                const x = 40 + i * 76;
                const active = phChoice === item;
                return (
                  <g key={item} onClick={() => setPhChoice(item)} className="cursor-pointer">
                    <path
                      d={`M${x} 54 L${x + 6} 128 L${x + 48} 128 L${x + 54} 54 Z`}
                      fill="#ffffff"
                      stroke={active ? '#0f172a' : '#64748b'}
                      strokeWidth={active ? 3 : 2}
                    />
                    <path
                      d={`M${x + 4} 84 L${x + 7} 126 L${x + 47} 126 L${x + 50} 84 Z`}
                      fill={phColors[item].fill}
                      style={{ transition: 'fill 300ms ease' }}
                    />
                    <text
                      x={x + 27}
                      y="42"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight={active ? 700 : 500}
                      className="fill-slate-700 dark:fill-slate-300"
                    >
                      {item === 'lahana'
                        ? 'Lahana'
                        : item === 'limon'
                        ? 'Limon'
                        : item === 'karbonat'
                        ? 'Karbonat'
                        : 'Sabun'}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div className="flex flex-wrap justify-center gap-2">
              {(['lahana', 'limon', 'karbonat', 'sabun'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPhChoice(item)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    phChoice === item
                      ? 'border-pink-600 bg-pink-700 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {item === 'lahana'
                    ? 'Lahana'
                    : item === 'limon'
                    ? 'Limon'
                    : item === 'karbonat'
                    ? 'Karbonat'
                    : 'Sabun'}
                </button>
              ))}
            </div>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
              <Beaker className="mr-1 inline h-3.5 w-3.5 text-pink-600" aria-hidden="true" />
              {phColors[phChoice].label} · <strong>{phColors[phChoice].kind}</strong>
            </p>
          </div>
        )}

        {/* 2. Kendi Kendine Şişen Balon */}
        {experimentId === 2 && (
          <div className="flex w-full max-w-md flex-col items-center gap-4">
            <svg viewBox="0 0 320 175" className="h-44 w-full">
              <rect x="20" y="156" width="280" height="8" rx="4" fill="#cbd5e1" />
              {/* Bottle */}
              <path d="M140 155 L140 102 L150 88 L150 76 L170 76 L170 88 L180 102 L180 155 Z" fill="#fef3c7" fillOpacity="0.4" stroke="#475569" strokeWidth="2.5" />
              <rect x="142" y="122" width="36" height="31" rx="2" fill="#fde68a" />
              {/* Bubbles when poured */}
              {balloonPoured && (
                <g>
                  <circle cx="152" cy="142" r="3" fill="#ffffff" className="sl-bubble" />
                  <circle cx="163" cy="138" r="2.5" fill="#ffffff" className="sl-bubble" style={{ animationDelay: '0.4s' }} />
                  <circle cx="157" cy="147" r="2.2" fill="#ffffff" className="sl-bubble" style={{ animationDelay: '0.9s' }} />
                  <circle cx="167" cy="144" r="2.8" fill="#ffffff" className="sl-bubble" style={{ animationDelay: '1.3s' }} />
                </g>
              )}
              {/* Balloon */}
              <ellipse
                cx="160"
                cy={balloonPoured ? 42 : 66}
                rx={balloonPoured ? 32 : 12}
                ry={balloonPoured ? 34 : 15}
                fill="#f97316"
                stroke="#9a3412"
                strokeWidth="2.5"
                style={{ transition: 'all 1.2s cubic-bezier(0.22, 1, 0.36, 1)' }}
              />
              <rect x="150" y="72" width="20" height="6" rx="2" fill="#ea580c" />
            </svg>
            <button
              type="button"
              onClick={() => setBalloonPoured((v) => !v)}
              className="inline-flex items-center gap-2 rounded-lg bg-pink-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-pink-800"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{balloonPoured ? 'Balonu Söndür / Tekrarla' : 'Karbonatı Sirkeye Dök'}</span>
            </button>
          </div>
        )}

        {/* 3. Siyahın Sırrı */}
        {experimentId === 3 && (
          <svg viewBox="0 0 340 165" className="h-44 w-full max-w-md">
            <rect x="20" y="146" width="300" height="8" rx="4" fill="#cbd5e1" />
            {/* Left beaker (before) */}
            <path d="M55 110 L60 144 L120 144 L125 110 Z" fill="#bae6fd" stroke="#475569" strokeWidth="2.2" />
            <rect x="76" y="34" width="28" height="92" fill="#ffffff" stroke="#475569" strokeWidth="2" />
            <circle cx="90" cy="108" r="6" fill="#0f172a" />
            {/* Arrow */}
            <path d="M148 90 L184 90 M176 82 L186 90 L176 98" fill="none" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            {/* Right beaker (after) */}
            <path d="M210 110 L215 144 L275 144 L280 110 Z" fill="#bae6fd" stroke="#475569" strokeWidth="2.2" />
            <rect x="231" y="34" width="28" height="92" fill="#ffffff" stroke="#475569" strokeWidth="2" />
            <rect x="234" y="42" width="22" height="10" rx="2" fill="#facc15" className="sl-steam" />
            <rect x="234" y="56" width="22" height="10" rx="2" fill="#fb7185" />
            <rect x="234" y="70" width="22" height="10" rx="2" fill="#38bdf8" />
            <rect x="234" y="84" width="22" height="10" rx="2" fill="#7c3aed" />
            <text x="90" y="24" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-300">Başlangıç</text>
            <text x="245" y="24" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-300">10 dk sonra</text>
          </svg>
        )}

        {/* 4. Dans Eden Üzümler */}
        {experimentId === 4 && (
          <svg viewBox="0 0 320 175" className="h-44 w-full max-w-md">
            <rect x="30" y="156" width="260" height="8" rx="4" fill="#cbd5e1" />
            <path d="M108 32 L118 154 L202 154 L212 32" fill="none" stroke="#334155" strokeWidth="3" />
            <path d="M111 48 L119 152 L201 152 L209 48 Z" fill="#dcfce7" fillOpacity="0.85" />
            <circle cx="136" cy="138" r="2.5" fill="#10b981" className="sl-bubble" />
            <circle cx="158" cy="144" r="3" fill="#10b981" className="sl-bubble" style={{ animationDelay: '0.6s' }} />
            <circle cx="182" cy="134" r="2.2" fill="#10b981" className="sl-bubble" style={{ animationDelay: '1.2s' }} />
            <g className="sl-raisin">
              <ellipse cx="142" cy="136" rx="7" ry="5" fill="#4c1d95" />
            </g>
            <g className="sl-raisin" style={{ animationDelay: '1.1s' }}>
              <ellipse cx="164" cy="138" rx="7" ry="5" fill="#581c87" />
            </g>
            <g className="sl-raisin" style={{ animationDelay: '2.2s' }}>
              <ellipse cx="182" cy="134" rx="6.5" ry="4.5" fill="#3b0764" />
            </g>
          </svg>
        )}

        {/* 5. Bardakta Gökdelen */}
        {experimentId === 5 && (
          <div className="flex w-full max-w-md flex-col items-center gap-3">
            <svg viewBox="0 0 320 170" className="h-44 w-full">
              <rect x="40" y="152" width="240" height="8" rx="4" fill="#cbd5e1" />
              <rect x="115" y="28" width="90" height="122" rx="4" fill="#ffffff" stroke="#334155" strokeWidth="3" />
              <rect x="117" y="42" width="86" height="34" fill="#fde047" />
              <rect x="117" y="76" width="86" height="36" fill="#38bdf8" />
              <rect x="117" y="112" width="86" height="36" fill="#d97706" />
              <text x="160" y="63" textAnchor="middle" fontSize="11" fontWeight="700" fill="#713f12">Yağ</text>
              <text x="160" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0c4a6e">Su</text>
              <text x="160" y="134" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">Bal</text>
              {(densityItem === 'both' || densityItem === 'grape') && (
                <circle cx="136" cy="112" r="7" fill="#581c87" stroke="#ffffff" strokeWidth="1.5" />
              )}
              {(densityItem === 'both' || densityItem === 'cap') && (
                <rect x="174" y="37" width="18" height="8" rx="2" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1.5" />
              )}
            </svg>
            <div className="flex flex-wrap justify-center gap-2">
              {(
                [
                  ['both', 'İkisi de'],
                  ['grape', 'Üzüm Bırak'],
                  ['cap', 'Kapak Bırak'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDensityItem(key)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                    densityItem === key
                      ? 'border-pink-600 bg-pink-700 text-white'
                      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 6. Buz Oltası */}
        {experimentId === 6 && (
          <svg viewBox="0 0 320 165" className="h-44 w-full max-w-md">
            <rect x="30" y="146" width="260" height="8" rx="4" fill="#cbd5e1" />
            <ellipse cx="160" cy="144" rx="56" ry="7" fill="#bae6fd" />
            <g className="sl-paper-float">
              <path d="M160 22 Q152 48 160 72" fill="none" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" />
              <rect x="132" y="68" width="56" height="52" rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
              <circle cx="146" cy="68" r="2.2" fill="#ffffff" stroke="#94a3b8" />
              <circle cx="172" cy="68" r="2.2" fill="#ffffff" stroke="#94a3b8" />
              <line x1="142" y1="84" x2="152" y2="84" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            </g>
          </svg>
        )}

        {/* 7. Düşmeyen Su */}
        {experimentId === 7 && (
          <svg viewBox="0 0 320 165" className="h-44 w-full max-w-md">
            <path d="M120 34 L132 104 L188 104 L200 34 Z" fill="#7dd3fc" stroke="#0f172a" strokeWidth="2.5" />
            <rect x="108" y="104" width="104" height="8" rx="2" fill="#fde047" stroke="#854d0e" strokeWidth="2" />
            <g className="sl-wave">
              <path d="M132 146 L132 120 M126 127 L132 118 L138 127" fill="none" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" />
              <path d="M160 146 L160 120 M154 127 L160 118 L166 127" fill="none" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" />
              <path d="M188 146 L188 120 M182 127 L188 118 L194 127" fill="none" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" />
            </g>
            <text x="234" y="136" fontSize="11" fontWeight="700" className="fill-blue-700 dark:fill-blue-300">Açık hava basıncı</text>
          </svg>
        )}

        {/* 8. Hangisi Önce Düşer? */}
        {experimentId === 8 && (
          <div className="flex w-full max-w-md flex-col items-center gap-3">
            <svg viewBox="0 0 320 160" className="h-40 w-full">
              <rect x="20" y="144" width="280" height="8" rx="4" fill="#cbd5e1" />
              {paperState === 'flat-vs-ball' ? (
                <g className="sl-paper-float">
                  <rect x="66" y="48" width="66" height="44" rx="2" fill="#ffffff" stroke="#334155" strokeWidth="2.5" />
                  <text x="99" y="114" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-300">Düz kâğıt (yavaş)</text>
                </g>
              ) : (
                <polygon points="82,110 98,98 118,104 120,126 100,136 82,126" fill="#ffffff" stroke="#334155" strokeWidth="2.5" />
              )}
              <polygon points="198,110 214,98 234,104 236,126 216,136 198,126" fill="#ffffff" stroke="#334155" strokeWidth="2.5" />
              <line x1="216" y1="42" x2="216" y2="88" stroke="#ea580c" strokeWidth="3" strokeDasharray="5 4" />
              <text x="216" y="140" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-orange-700 dark:fill-orange-300" dy="15">
                {paperState === 'flat-vs-ball' ? 'Buruşuk (hızlı)' : 'İkisi de aynı anda!'}
              </text>
            </svg>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPaperState('flat-vs-ball')}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                  paperState === 'flat-vs-ball' ? 'border-orange-600 bg-orange-600 text-white' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                Düz vs Buruşuk
              </button>
              <button
                type="button"
                onClick={() => setPaperState('both-ball')}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                  paperState === 'both-ball' ? 'border-orange-600 bg-orange-600 text-white' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                İkisi de Buruşuk
              </button>
            </div>
          </div>
        )}

        {/* 9. Kâğıt Köprü */}
        {experimentId === 9 && (
          <div className="flex w-full max-w-md flex-col items-center gap-3">
            <svg viewBox="0 0 320 150" className="h-40 w-full">
              <rect x="20" y="132" width="280" height="8" rx="4" fill="#cbd5e1" />
              <rect x="44" y="64" width="38" height="68" rx="3" fill="#6366f1" stroke="#312e81" strokeWidth="2" />
              <rect x="238" y="64" width="38" height="68" rx="3" fill="#6366f1" stroke="#312e81" strokeWidth="2" />
              {bridgeFolded ? (
                <>
                  <polyline
                    points="64,66 84,52 104,66 124,52 144,66 164,52 184,66 204,52 224,66 244,52 256,66"
                    fill="none"
                    stroke="#0f172a"
                    strokeWidth="3"
                  />
                  {[0, 1, 2, 3].map((i) => (
                    <ellipse key={i} cx="160" cy={46 - i * 8} rx="22" ry="5" fill="#facc15" stroke="#854d0e" strokeWidth="1.5" />
                  ))}
                  <text x="160" y="114" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-orange-700 dark:fill-orange-300">Akordeon katlar yükü dağıtır</text>
                </>
              ) : (
                <>
                  <path d="M64 66 Q160 112 256 66" fill="none" stroke="#0f172a" strokeWidth="3" />
                  <ellipse cx="160" cy="84" rx="18" ry="5" fill="#facc15" stroke="#854d0e" strokeWidth="1.5" />
                  <text x="160" y="122" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-600 dark:fill-slate-300">Düz kâğıt kolayca bükülür</text>
                </>
              )}
            </svg>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setBridgeFolded(false)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                  !bridgeFolded ? 'border-orange-600 bg-orange-600 text-white' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                Düz Kâğıt
              </button>
              <button
                type="button"
                onClick={() => setBridgeFolded(true)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                  bridgeFolded ? 'border-orange-600 bg-orange-600 text-white' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                Akordeon Katlı
              </button>
            </div>
          </div>
        )}

        {/* 10. Yerçekimine Kafa Tut */}
        {experimentId === 10 && (
          <svg viewBox="0 0 320 160" className="h-44 w-full max-w-md">
            <rect x="30" y="142" width="260" height="8" rx="4" fill="#cbd5e1" />
            <path d="M160 140 L160 80 L218 80 L218 140 Z" fill="#e2e8f0" stroke="#334155" strokeWidth="2.5" />
            <g className="sl-paper-float" style={{ transformOrigin: '160px 78px' }}>
              <line x1="100" y1="78" x2="178" y2="78" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
              <path d="M108 78 Q120 124 202 118" fill="none" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
              <path d="M114 78 Q132 132 208 124" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
              <circle cx="160" cy="78" r="5" fill="#ea580c" />
            </g>
            <text x="160" y="54" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-orange-700 dark:fill-orange-300">Denge noktası</text>
          </svg>
        )}

        {/* 11. Balon Roketi */}
        {experimentId === 11 && (
          <div className="flex w-full max-w-md flex-col items-center gap-3">
            <svg viewBox="0 0 360 130" className="h-36 w-full">
              <line x1="20" y1="44" x2="340" y2="44" stroke="#475569" strokeWidth="2.5" />
              <g
                style={{
                  transform: rocketLaunched
                    ? `translateX(${rocketPower === 'high' ? 210 : 105}px)`
                    : 'translateX(0px)',
                  transition: `transform ${rocketPower === 'high' ? '0.9s' : '0.7s'} cubic-bezier(0.22, 1, 0.36, 1)`,
                }}
              >
                <rect x="44" y="38" width="46" height="11" rx="3" fill="#f43f5e" />
                <ellipse cx="68" cy="68" rx={rocketPower === 'high' ? 30 : 20} ry={rocketPower === 'high' ? 18 : 13} fill="#0ea5e9" stroke="#0369a1" strokeWidth="2.2" />
                {rocketLaunched && (
                  <g>
                    <line x1="34" y1="62" x2="12" y2="62" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="34" y1="70" x2="8" y2="70" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="34" y1="78" x2="14" y2="78" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
                  </g>
                )}
              </g>
              <text x="72" y="114" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-300">Hava geriye ←</text>
              <text x="278" y="114" textAnchor="middle" fontSize="11" className="fill-orange-700 dark:fill-orange-300">→ Balon ileriye</text>
            </svg>
            <div className="flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => { setRocketPower('low'); setRocketLaunched(false); }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${rocketPower === 'low' ? 'border-orange-600 bg-orange-100 text-orange-900' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}
              >
                Az Şişkin
              </button>
              <button
                type="button"
                onClick={() => { setRocketPower('high'); setRocketLaunched(false); }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${rocketPower === 'high' ? 'border-orange-600 bg-orange-100 text-orange-900' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}
              >
                Çok Şişkin
              </button>
              <button
                type="button"
                onClick={() => setRocketLaunched((v) => !v)}
                className="rounded-lg bg-orange-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-orange-700"
              >
                {rocketLaunched ? 'Geri Al' : 'Bırak!'}
              </button>
            </div>
          </div>
        )}

        {/* 12. Tembel Para */}
        {experimentId === 12 && (
          <div className="flex w-full max-w-md flex-col items-center gap-3">
            <svg viewBox="0 0 320 165" className="h-44 w-full">
              <rect x="30" y="148" width="260" height="8" rx="4" fill="#cbd5e1" />
              <path d="M126 76 L136 146 L184 146 L194 76 Z" fill="#e2e8f0" stroke="#334155" strokeWidth="2.5" />
              <rect
                x={coinMode === 'fast' ? 62 : 96}
                y="68"
                width="96"
                height="8"
                rx="2"
                fill="#fda4af"
                stroke="#be123c"
                strokeWidth="2"
                style={{ transition: 'transform 0.5s ease' }}
              />
              <ellipse
                cx={coinMode === 'fast' ? 160 : 144}
                cy={coinMode === 'fast' ? 136 : 62}
                rx="14"
                ry="6"
                fill="#facc15"
                stroke="#854d0e"
                strokeWidth="2"
                style={{ transition: 'all 0.55s ease' }}
              />
              <text x="160" y="34" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-orange-700 dark:fill-orange-300">
                {coinMode === 'fast' ? 'Hızlı fiske: Para bardağa düşer!' : 'Yavaş çekiş: Para kartonla gider'}
              </text>
            </svg>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setCoinMode('fast')}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${coinMode === 'fast' ? 'border-orange-600 bg-orange-600 text-white' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}
              >
                Hızlı Fiske
              </button>
              <button
                type="button"
                onClick={() => setCoinMode('slow')}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${coinMode === 'slow' ? 'border-orange-600 bg-orange-600 text-white' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}
              >
                Yavaş Çek
              </button>
            </div>
          </div>
        )}

        {/* 13. Yön Değiştiren Ok */}
        {experimentId === 13 && (
          <div className="flex w-full max-w-md flex-col items-center gap-3">
            <svg viewBox="0 0 320 160" className="h-40 w-full">
              <rect x="30" y="142" width="260" height="8" rx="4" fill="#cbd5e1" />
              {/* Real arrow right */}
              <path d="M228 84 L268 84 M258 74 L270 84 L258 94" fill="none" stroke="#7c3aed" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <text x="250" y="64" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-300">Gerçek</text>
              {/* Glass */}
              <path d="M114 34 L122 140 L198 140 L206 34 Z" fill="#f8fafc" stroke="#334155" strokeWidth="3" />
              <rect
                x="120"
                y={138 - Math.round((waterLevel / 100) * 96)}
                width="80"
                height={Math.round((waterLevel / 100) * 96)}
                fill="#7dd3fc"
                fillOpacity="0.72"
              />
              {waterLevel >= 55 ? (
                <path d="M180 86 L140 86 M150 76 L138 86 L150 96" fill="none" stroke="#6d28d9" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <path d="M140 86 L180 86 M170 76 L182 86 L170 96" fill="none" stroke="#6d28d9" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
              )}
              <text x="160" y="24" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-300">Bardağın arkasında</text>
            </svg>
            <label className="flex w-full max-w-xs items-center gap-3 text-xs font-medium text-slate-700 dark:text-slate-300">
              <span className="shrink-0">Su seviyesi: %{waterLevel}</span>
              <input
                type="range"
                min={0}
                max={100}
                value={waterLevel}
                onChange={(e) => setWaterLevel(Number(e.target.value))}
                className="w-full accent-violet-600"
              />
            </label>
          </div>
        )}

        {/* 14. Evde Gökkuşağı */}
        {experimentId === 14 && (
          <svg viewBox="0 0 340 160" className="h-44 w-full max-w-md">
            <circle cx="52" cy="46" r="22" fill="#facc15" stroke="#d97706" strokeWidth="2.5" />
            <line x1="74" y1="56" x2="128" y2="74" stroke="#fde047" strokeWidth="6" strokeLinecap="round" />
            <path d="M126 38 L134 114 L182 114 L190 38 Z" fill="#bae6fd" stroke="#334155" strokeWidth="2.5" />
            <polygon points="184,82 288,136 274,142 184,96" fill="#ef4444" fillOpacity="0.85" />
            <polygon points="184,88 274,142 260,145 184,99" fill="#f59e0b" fillOpacity="0.85" />
            <polygon points="184,92 260,145 246,147 184,102" fill="#facc15" fillOpacity="0.85" />
            <polygon points="184,96 246,147 232,148 184,104" fill="#22c55e" fillOpacity="0.85" />
            <polygon points="184,100 232,148 218,148 184,106" fill="#3b82f6" fillOpacity="0.85" />
            <rect x="206" y="144" width="110" height="8" rx="2" fill="#ffffff" stroke="#64748b" strokeWidth="2" />
            <text x="170" y="152" fontSize="10" className="fill-slate-600 dark:fill-slate-300" textAnchor="middle">Güneş’e doğrudan bakma!</text>
          </svg>
        )}

        {/* 15. İpli Telefon */}
        {experimentId === 15 && (
          <div className="flex w-full max-w-md flex-col items-center gap-3">
            <svg viewBox="0 0 340 120" className="h-32 w-full">
              <polygon points="24,38 74,48 74,72 24,82" fill="#facc15" stroke="#854d0e" strokeWidth="2.5" />
              <polygon points="316,38 266,48 266,72 316,82" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="2.5" />
              {phoneTight ? (
                <>
                  <line x1="74" y1="60" x2="266" y2="60" stroke="#334155" strokeWidth="2.5" />
                  <g className="sl-wave">
                    <path d="M110 50 Q116 60 110 70 M145 50 Q151 60 145 70 M180 50 Q186 60 180 70 M215 50 Q221 60 215 70" fill="none" stroke="#6d28d9" strokeWidth="2.5" strokeLinecap="round" />
                  </g>
                </>
              ) : (
                <path d="M74 60 Q170 108 266 60" fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="6 4" />
              )}
              <text x="170" y="26" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-violet-700 dark:fill-violet-300">
                {phoneTight ? 'Gergin ip titreşimi net iletir' : 'Gevşek ip titreşimi sönümler'}
              </text>
            </svg>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPhoneTight(true)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${phoneTight ? 'border-violet-700 bg-violet-700 text-white' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}
              >
                Gergin İp
              </button>
              <button
                type="button"
                onClick={() => setPhoneTight(false)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${!phoneTight ? 'border-violet-700 bg-violet-700 text-white' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}
              >
                Gevşek İp
              </button>
            </div>
          </div>
        )}

        {/* 16. Bardak Piyanosu (PLAYABLE Web Audio!) */}
        {experimentId === 16 && (
          <div className="flex w-full max-w-md flex-col items-center gap-4">
            <div className="flex items-end justify-center gap-3">
              {[
                { label: 'Do', pct: 20, color: 'bg-rose-400' },
                { label: 'Re', pct: 38, color: 'bg-amber-400' },
                { label: 'Mi', pct: 55, color: 'bg-yellow-300' },
                { label: 'Sol', pct: 72, color: 'bg-emerald-400' },
                { label: 'La', pct: 90, color: 'bg-sky-500' },
              ].map((glass, i) => (
                <button
                  key={glass.label}
                  type="button"
                  onClick={() => playGlassNote(i)}
                  className={`group relative flex h-32 w-12 flex-col justify-end overflow-hidden rounded-b-lg border-2 bg-white transition-transform dark:bg-slate-900 ${
                    activeNote === i
                      ? 'scale-105 border-violet-600'
                      : 'border-slate-400 hover:-translate-y-1'
                  }`}
                >
                  <div
                    className={`w-full transition-all ${glass.color}`}
                    style={{ height: `${glass.pct}%` }}
                  />
                  <span className="absolute inset-x-0 top-1.5 text-center text-[11px] font-bold text-slate-700 dark:text-slate-200">
                    {glass.label}
                  </span>
                </button>
              ))}
            </div>
            <p className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
              <Volume2 className="h-3.5 w-3.5 text-violet-600" aria-hidden="true" />
              <span>Bardaklara tıklayarak çal! Su arttıkça ses kalınlaşır.</span>
            </p>
          </div>
        )}

        {/* 17. Suyu Büken Balon */}
        {experimentId === 17 && (
          <svg viewBox="0 0 320 160" className="h-44 w-full max-w-md">
            <rect x="200" y="18" width="26" height="14" rx="3" fill="#64748b" />
            <path d="M213 32 Q188 86 198 144" fill="none" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" className="sl-wave" />
            <ellipse cx="118" cy="72" rx="34" ry="42" fill="#f97316" stroke="#9a3412" strokeWidth="2.5" />
            <text x="118" y="76" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">− − −</text>
            <g className="sl-bubble" style={{ animationDuration: '2.6s' }}>
              <rect x="108" y="128" width="10" height="8" rx="1" fill="#fde047" />
              <rect x="128" y="124" width="10" height="8" rx="1" fill="#f472b6" />
              <rect x="142" y="132" width="10" height="8" rx="1" fill="#60a5fa" />
            </g>
            <text x="160" y="152" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-300">Elektrik yükü suyu kendine çeker</text>
          </svg>
        )}

        {/* 18. Kaşıktaki Ben */}
        {experimentId === 18 && (
          <div className="flex w-full max-w-md flex-col items-center gap-3">
            <svg viewBox="0 0 320 155" className="h-40 w-full">
              <ellipse cx="160" cy="64" rx="36" ry="46" fill="#cbd5e1" stroke="#334155" strokeWidth="3" />
              <rect x="152" y="108" width="16" height="40" rx="6" fill="#94a3b8" stroke="#334155" strokeWidth="2.5" />
              <g transform={spoonSide === 'concave' ? 'rotate(180 160 64)' : ''}>
                <circle cx="160" cy="64" r="18" fill="#fed7aa" stroke="#9a3412" strokeWidth="2" />
                <circle cx="154" cy="59" r="2.2" fill="#0f172a" />
                <circle cx="166" cy="59" r="2.2" fill="#0f172a" />
                <path d="M153 70 Q160 76 167 70" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
              </g>
              <text x="160" y="148" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-violet-700 dark:fill-violet-300" dy="-134">
                {spoonSide === 'concave' ? 'İç yüz (çukur ayna): Görüntü ters' : 'Dış yüz (tümsek ayna): Görüntü düz'}
              </text>
            </svg>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSpoonSide('concave')}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${spoonSide === 'concave' ? 'border-violet-700 bg-violet-700 text-white' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}
              >
                Çukur (İç) Yüz
              </button>
              <button
                type="button"
                onClick={() => setSpoonSide('convex')}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${spoonSide === 'convex' ? 'border-violet-700 bg-violet-700 text-white' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}
              >
                Tümsek (Arka) Yüz
              </button>
            </div>
          </div>
        )}

        {/* 19. Kalbinin Ritmi (Built-in Timer + BPM Calculator) */}
        {experimentId === 19 && (
          <div className="flex w-full max-w-md flex-col items-center gap-4">
            <svg viewBox="0 0 280 110" className="h-28 w-full">
              <path
                d="M140 94 C100 70 84 48 84 32 C84 18 96 10 108 10 C122 10 134 22 140 30 C146 22 158 10 172 10 C184 10 196 18 196 32 C196 48 180 70 140 94 Z"
                fill="#ef4444"
                stroke="#991b1b"
                strokeWidth="2.5"
                className="sl-heart"
              />
              <polyline
                points="20,56 96,56 108,30 122,82 138,18 152,78 164,56 260,56"
                fill="none"
                stroke="#ffffff"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="sl-ecg"
              />
            </svg>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => { setPulsePhase('counting'); setTimerLeft(30); }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-green-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-green-800"
              >
                <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>30 sn Nabız Say</span>
              </button>
              <button
                type="button"
                onClick={() => { setPulsePhase('jumping'); setTimerLeft(60); }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-green-300 bg-white px-3.5 py-2 text-xs font-semibold text-green-800 hover:bg-green-50 dark:border-green-800 dark:bg-slate-800 dark:text-green-300"
              >
                <HeartPulse className="h-3.5 w-3.5" aria-hidden="true" />
                <span>1 dk Zıpla</span>
              </button>
            </div>
            {pulsePhase !== 'idle' && (
              <p className="font-mono text-2xl font-bold text-green-700 tabular-nums dark:text-green-300">
                {timerLeft} sn {pulsePhase === 'counting' ? 'nabzını say…' : 'zıpla / yürü…'}
              </p>
            )}
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <label htmlFor="bpm-input">30 sn sayım:</label>
              <input
                id="bpm-input"
                type="number"
                min={0}
                max={200}
                value={countedBeats}
                onChange={(e) => setCountedBeats(e.target.value)}
                placeholder="örn. 38"
                className="w-20 rounded-md border border-slate-300 bg-white px-2 py-1 text-center font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              {bpmValue !== null && (
                <span className="font-semibold text-green-700 tabular-nums dark:text-green-300">
                  = {bpmValue} atım/dk
                </span>
              )}
            </div>
          </div>
        )}

        {/* 20. Gözündeki Görünmez Nokta */}
        {experimentId === 20 && (
          <div className="flex w-full max-w-lg flex-col items-center gap-4">
            <p className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
              <Eye className="h-4 w-4 text-green-700 dark:text-green-400" aria-hidden="true" />
              <span>Sol gözünü kapat, sağ gözünle <strong>×</strong> işaretine bak ve ekrana yaklaş.</span>
            </p>
            <div className="flex h-28 w-full items-center justify-center rounded-xl border-2 border-slate-300 bg-white px-6 dark:border-slate-700 dark:bg-slate-900">
              <div className="flex items-center" style={{ gap: `${blindGap}px` }}>
                <span className="select-none text-3xl font-black text-slate-900 dark:text-white">×</span>
                <span className="inline-block h-6 w-6 rounded-full bg-slate-900 dark:bg-white" />
              </div>
            </div>
            <label className="flex w-full max-w-xs items-center gap-3 text-xs font-medium text-slate-600 dark:text-slate-300">
              <span className="shrink-0">Aralık: {blindGap} px</span>
              <input
                type="range"
                min={80}
                max={260}
                value={blindGap}
                onChange={(e) => setBlindGap(Number(e.target.value))}
                className="w-full accent-green-700"
              />
            </label>
          </div>
        )}

        {/* 21. Fasulye Oteli */}
        {experimentId === 21 && (
          <div className="flex w-full max-w-md flex-col items-center gap-3">
            <svg viewBox="0 0 320 165" className="h-44 w-full">
              <rect x="20" y="148" width="280" height="8" rx="4" fill="#cbd5e1" />
              {/* Sunlight side */}
              <circle cx="48" cy="34" r="14" fill="#facc15" stroke="#d97706" strokeWidth="2" />
              <polygon points="74,146 82,110 124,110 132,146" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
              <line x1="103" y1="110" x2="103" y2={110 - beanDay * 4.5} stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
              {beanDay >= 3 && (
                <>
                  <ellipse cx="92" cy={110 - beanDay * 4.5 + 4} rx="12" ry="6" fill="#22c55e" transform={`rotate(-18 92 ${110 - beanDay * 4.5 + 4})`} />
                  <ellipse cx="114" cy={110 - beanDay * 4.5 + 4} rx="12" ry="6" fill="#22c55e" transform={`rotate(18 114 ${110 - beanDay * 4.5 + 4})`} />
                </>
              )}
              <text x="103" y="162" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-green-700 dark:fill-green-300">Işıkta (sağlam)</text>
              {/* Dark cupboard side */}
              <rect x="180" y="18" width="88" height="128" rx="4" fill="#cbd5e1" fillOpacity="0.45" stroke="#64748b" strokeWidth="2" strokeDasharray="5 3" />
              <polygon points="196,146 204,110 246,110 254,146" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
              <path
                d={`M225 110 Q236 ${110 - beanDay * 4.5} 222 ${110 - beanDay * 7.8}`}
                fill="none"
                stroke="#a3e635"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="222" cy={110 - beanDay * 7.8} r="5" fill="#d9f99d" stroke="#65a30d" strokeWidth="1.5" />
              <text x="224" y="162" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-slate-600 dark:fill-slate-300">Karanlıkta (uzun, soluk)</text>
            </svg>
            <label className="flex w-full max-w-xs items-center gap-3 text-xs font-medium text-slate-700 dark:text-slate-300">
              <Sprout className="h-4 w-4 text-green-700 shrink-0" aria-hidden="true" />
              <span className="shrink-0 tabular-nums">{beanDay}. gün</span>
              <input
                type="range"
                min={1}
                max={10}
                value={beanDay}
                onChange={(e) => setBeanDay(Number(e.target.value))}
                className="w-full accent-green-700"
              />
            </label>
          </div>
        )}

        {/* 22. Refleks Testi (Clickable Reaction Time Game) */}
        {experimentId === 22 && (
          <div className="flex w-full max-w-md flex-col items-center gap-3">
            <button
              type="button"
              onClick={
                reflexState === 'idle' || reflexState === 'result' || reflexState === 'early'
                  ? startReflexTest
                  : handleReflexTap
              }
              className={`flex h-36 w-full flex-col items-center justify-center rounded-xl border-2 text-center transition-colors ${
                reflexState === 'waiting'
                  ? 'border-amber-500 bg-amber-100 text-amber-950 dark:bg-amber-950/60 dark:text-amber-200'
                  : reflexState === 'go'
                  ? 'border-emerald-600 bg-emerald-500 text-white'
                  : reflexState === 'early'
                  ? 'border-rose-500 bg-rose-100 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                  : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
              }`}
            >
              {reflexState === 'idle' && (
                <>
                  <span className="text-base font-bold">Refleks Testini Başlat</span>
                  <span className="mt-1 text-xs opacity-75">Ekran yeşile dönünce hemen tıkla!</span>
                </>
              )}
              {reflexState === 'waiting' && (
                <>
                  <span className="text-base font-bold">Hazır ol… Bekle!</span>
                  <span className="mt-1 text-xs opacity-80">Henüz tıklama.</span>
                </>
              )}
              {reflexState === 'go' && (
                <span className="text-2xl font-black tracking-wide">ŞİMDİ TIKLA!</span>
              )}
              {reflexState === 'early' && (
                <>
                  <span className="text-base font-bold">Çok erken tıkladın!</span>
                  <span className="mt-1 text-xs opacity-80">Tekrar denemek için dokun.</span>
                </>
              )}
              {reflexState === 'result' && reflexMs !== null && (
                <>
                  <span className="font-mono text-2xl font-black tabular-nums">
                    {reflexMs} ms ({(reflexMs / 1000).toFixed(2)} sn)
                  </span>
                  <span className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    Cetvel karşılığı: yaklaşık <strong>{approxCmFromMs(reflexMs)} cm</strong> · Tekrar dene
                  </span>
                </>
              )}
            </button>
          </div>
        )}

        {/* 23. Burnun Olmadan Tat */}
        {experimentId === 23 && (
          <svg viewBox="0 0 320 145" className="h-40 w-full max-w-md">
            <circle cx="110" cy="76" r="34" fill="#fed7aa" stroke="#9a3412" strokeWidth="2.5" />
            <rect x="78" y="54" width="64" height="16" rx="4" fill="#1e293b" />
            <path d="M100 94 Q110 100 120 94" fill="none" stroke="#9a3412" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="212" cy="76" r="22" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
            <path d="M212 54 Q216 44 224 44" fill="none" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="262" cy="82" rx="16" ry="20" fill="#a3e635" stroke="#3f6212" strokeWidth="2" />
            <text x="160" y="132" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-300">Elma mı, armut mu? Koku olmadan zorlaşır.</text>
          </svg>
        )}

        {/* 24. Parmak İzi Arşivi */}
        {experimentId === 24 && (
          <svg viewBox="0 0 320 150" className="h-40 w-full max-w-md">
            {[
              { x: 65, label: 'Halka' },
              { x: 160, label: 'İlmek' },
              { x: 255, label: 'Kemer' },
            ].map((p, i) => (
              <g key={p.label}>
                <rect x={p.x - 32} y="24" width="64" height="90" rx="12" fill="#ffffff" stroke="#334155" strokeWidth="2" />
                {i === 0 && (
                  <>
                    <circle cx={p.x} cy="68" r="20" fill="none" stroke="#15803d" strokeWidth="2" />
                    <circle cx={p.x} cy="68" r="13" fill="none" stroke="#15803d" strokeWidth="2" />
                    <circle cx={p.x} cy="68" r="6" fill="none" stroke="#15803d" strokeWidth="2" />
                  </>
                )}
                {i === 1 && (
                  <>
                    <path d={`M${p.x - 16} 90 C${p.x - 16} 44 ${p.x + 16} 44 ${p.x + 16} 90`} fill="none" stroke="#15803d" strokeWidth="2" />
                    <path d={`M${p.x - 9} 90 C${p.x - 9} 54 ${p.x + 9} 54 ${p.x + 9} 90`} fill="none" stroke="#15803d" strokeWidth="2" />
                    <path d={`M${p.x} 90 L${p.x} 66`} fill="none" stroke="#15803d" strokeWidth="2" />
                  </>
                )}
                {i === 2 && (
                  <>
                    <path d={`M${p.x - 22} 84 Q${p.x} 48 ${p.x + 22} 84`} fill="none" stroke="#15803d" strokeWidth="2" />
                    <path d={`M${p.x - 22} 72 Q${p.x} 36 ${p.x + 22} 72`} fill="none" stroke="#15803d" strokeWidth="2" />
                    <path d={`M${p.x - 22} 96 Q${p.x} 60 ${p.x + 22} 96`} fill="none" stroke="#15803d" strokeWidth="2" />
                  </>
                )}
                <text x={p.x} y="136" textAnchor="middle" fontSize="11" fontWeight="600" className="fill-slate-700 dark:fill-slate-300">{p.label}</text>
              </g>
            ))}
          </svg>
        )}

        {/* 25. Gölge Saati */}
        {experimentId === 25 && (
          <div className="flex w-full max-w-md flex-col items-center gap-3">
            <svg viewBox="0 0 320 160" className="h-40 w-full">
              <rect x="0" y="130" width="320" height="30" fill="#dcfce7" />
              <circle
                cx={shadowTime === 'sabah' ? 56 : shadowTime === 'ogle' ? 160 : 264}
                cy={shadowTime === 'ogle' ? 28 : 58}
                r="18"
                fill="#facc15"
                stroke="#d97706"
                strokeWidth="2.5"
                style={{ transition: 'all 0.45s ease' }}
              />
              {/* Shadow */}
              <polygon
                points={
                  shadowTime === 'sabah'
                    ? '160,130 278,136 160,139'
                    : shadowTime === 'ogle'
                    ? '156,130 184,135 156,139'
                    : '160,130 42,136 160,139'
                }
                fill="#64748b"
                fillOpacity="0.6"
                style={{ transition: 'all 0.45s ease' }}
              />
              {/* Stick */}
              <rect x="157" y="72" width="6" height="60" rx="2" fill="#78350f" />
            </svg>
            <div className="flex gap-2">
              {(
                [
                  ['sabah', 'Sabah (uzun)'],
                  ['ogle', 'Öğle (en kısa)'],
                  ['ikindi', 'İkindi (uzun)'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setShadowTime(key)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold ${shadowTime === key ? 'border-blue-700 bg-blue-700 text-white' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}
                >
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 26. Ay Günlüğü */}
        {experimentId === 26 && (
          <div className="flex w-full max-w-md flex-col items-center gap-3">
            <div className="flex h-36 w-full items-center justify-center rounded-xl bg-slate-900">
              <svg viewBox="0 0 120 120" className="h-28 w-28">
                <circle cx="60" cy="60" r="42" fill="#1e293b" stroke="#475569" strokeWidth="2" />
                {moonPhaseIdx === 1 && (
                  <path d="M60 18 A42 42 0 0 1 60 102 A24 42 0 0 0 60 18 Z" fill="#fef08a" />
                )}
                {moonPhaseIdx === 2 && (
                  <path d="M60 18 A42 42 0 0 1 60 102 Z" fill="#fef08a" />
                )}
                {moonPhaseIdx === 3 && (
                  <path d="M60 18 A42 42 0 0 1 60 102 A20 42 0 0 1 60 18 Z" fill="#fef08a" />
                )}
                {moonPhaseIdx === 4 && <circle cx="60" cy="60" r="42" fill="#fef08a" />}
              </svg>
            </div>
            <label className="flex w-full max-w-xs items-center gap-3 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span className="shrink-0 w-24">{moonNames[moonPhaseIdx]}</span>
              <input
                type="range"
                min={0}
                max={4}
                step={1}
                value={moonPhaseIdx}
                onChange={(e) => setMoonPhaseIdx(Number(e.target.value))}
                className="w-full accent-blue-700"
              />
            </label>
          </div>
        )}

        {/* 27. Krater Fabrikası */}
        {experimentId === 27 && (
          <div className="flex w-full max-w-md flex-col items-center gap-3">
            <svg viewBox="0 0 320 155" className="h-40 w-full">
              <rect x="40" y="96" width="240" height="44" rx="4" fill="#fef3c7" stroke="#92400e" strokeWidth="2.5" />
              <rect x="40" y="96" width="240" height="10" fill="#78350f" />
              <ellipse
                cx="160"
                cy="102"
                rx={craterHeight === 100 ? 44 : 20}
                ry={craterHeight === 100 ? 11 : 6}
                fill="#fde68a"
                stroke="#92400e"
                strokeWidth="2"
                style={{ transition: 'all 0.4s ease' }}
              />
              <circle
                cx="160"
                cy={craterHeight === 100 ? 22 : 62}
                r="10"
                fill="#3b82f6"
                stroke="#1e3a8a"
                strokeWidth="2"
                style={{ transition: 'all 0.4s ease' }}
              />
              <line
                x1="160"
                y1={craterHeight === 100 ? 34 : 74}
                x2="160"
                y2="92"
                stroke="#1d4ed8"
                strokeWidth="2.5"
                strokeDasharray="4 4"
              />
            </svg>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setCraterHeight(20)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${craterHeight === 20 ? 'border-blue-700 bg-blue-700 text-white' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}
              >
                20 cm’den bırak
              </button>
              <button
                type="button"
                onClick={() => setCraterHeight(100)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${craterHeight === 100 ? 'border-blue-700 bg-blue-700 text-white' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}
              >
                100 cm’den bırak
              </button>
            </div>
          </div>
        )}

        {/* 28. Poşette Yağmur */}
        {experimentId === 28 && (
          <svg viewBox="0 0 320 165" className="h-44 w-full max-w-md">
            <circle cx="256" cy="44" r="20" fill="#facc15" stroke="#d97706" strokeWidth="2.5" />
            <rect x="96" y="22" width="112" height="126" rx="8" fill="#e0f2fe" fillOpacity="0.65" stroke="#0369a1" strokeWidth="3" />
            <line x1="96" y1="36" x2="208" y2="36" stroke="#0284c7" strokeWidth="2" />
            <rect x="99" y="108" width="106" height="37" rx="4" fill="#38bdf8" />
            <g className="sl-steam">
              <path d="M136 102 L136 74 M130 82 L136 72 L142 82" fill="none" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" />
            </g>
            <g className="sl-rain">
              <circle cx="158" cy="48" r="3" fill="#0284c7" />
              <circle cx="176" cy="58" r="3" fill="#0284c7" />
              <circle cx="122" cy="54" r="2.8" fill="#0284c7" />
            </g>
            <text x="152" y="160" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-300">Buharlaşma → Yoğuşma → Damla</text>
          </svg>
        )}

        {/* 29. Çamurdan Temiz Suya */}
        {experimentId === 29 && (
          <svg viewBox="0 0 320 165" className="h-44 w-full max-w-md">
            <polygon points="108,22 212,22 174,108 146,108" fill="#ffffff" stroke="#334155" strokeWidth="2.5" />
            <polygon points="113,26 207,26 196,52 124,52" fill="#94a3b8" />
            <polygon points="124,52 196,52 184,80 136,80" fill="#fbbf24" />
            <polygon points="136,80 184,80 174,104 146,104" fill="#f1f5f9" />
            <circle cx="160" cy="118" r="3.5" fill="#38bdf8" className="sl-rain" />
            <path d="M134 122 L140 154 L180 154 L186 122 Z" fill="#e0f2fe" stroke="#334155" strokeWidth="2" />
            <text x="234" y="42" fontSize="10" fontWeight="600" className="fill-slate-600 dark:fill-slate-300">Küçük taş</text>
            <text x="220" y="70" fontSize="10" fontWeight="600" className="fill-slate-600 dark:fill-slate-300">Kum</text>
            <text x="206" y="96" fontSize="10" fontWeight="600" className="fill-slate-600 dark:fill-slate-300">Pamuk</text>
          </svg>
        )}

        {/* 30. Senin Deneyin */}
        {experimentId === 30 && (
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
              <Music className="hidden" aria-hidden="true" />
              <Sparkles className="h-8 w-8" aria-hidden="true" />
            </div>
            <p className="max-w-sm text-sm font-semibold text-slate-800 dark:text-slate-100">
              Kendi bilimsel sorunun başrolde!
            </p>
            <p className="max-w-sm text-xs text-slate-600 dark:text-slate-400">
              Tek bir değişkeni değiştir, diğer her şeyi aynı tut ve sonucu aşağıdaki gözlem defterine kaydet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
