import { PageRoute } from '../types/lgs';

type MatterRouteName =
  | 'periodic-history'
  | 'periodic-properties'
  | 'element-properties'
  | 'physical-chemical-changes'
  | 'chemical-reactions'
  | 'acids-bases'
  | 'specific-heat'
  | 'phase-changes';

interface MatterUnitNavProps {
  active: MatterRouteName;
  onNavigate: (route: PageRoute) => void;
}

const MATTER_TOPICS: { name: MatterRouteName; label: string }[] = [
  { name: 'periodic-history', label: '1. Periyodik Sistemin Tarihçesi' },
  { name: 'periodic-properties', label: '2. Periyodik Sistemin Özellikleri' },
  { name: 'element-properties', label: '3. Elementlerin Özellikleri' },
  { name: 'physical-chemical-changes', label: '4. Fiziksel ve Kimyasal Değişimler' },
  { name: 'chemical-reactions', label: '5. Kimyasal Tepkimeler' },
  { name: 'acids-bases', label: '6. Asitler ve Bazlar' },
  { name: 'specific-heat', label: '7. Öz Isı' },
  { name: 'phase-changes', label: '8. Hal Değişimleri' },
];

export default function MatterUnitNav({ active, onNavigate }: MatterUnitNavProps) {
  return (
    <nav
      aria-label="Madde ve Endüstri ünite konuları"
      className="flex flex-wrap gap-2 border-b border-slate-200 bg-[#F8FAFC] px-4 py-3 sm:px-5 dark:border-slate-800 dark:bg-slate-950"
    >
      {MATTER_TOPICS.map((topic) => {
        const isActive = topic.name === active;
        return (
          <button
            key={topic.name}
            type="button"
            onClick={() => onNavigate({ name: topic.name })}
            aria-current={isActive ? 'page' : undefined}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              isActive
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {topic.label}
          </button>
        );
      })}
    </nav>
  );
}
