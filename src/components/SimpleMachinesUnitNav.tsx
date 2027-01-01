import { PageRoute } from '../types/lgs';

type SimpleMachinesRouteName =
  | 'simple-machines-overview'
  | 'pulleys'
  | 'inclined-plane-screw'
  | 'gears-belts'
  | 'wheel-axle'
  | 'compound-machines';

interface SimpleMachinesUnitNavProps {
  active: SimpleMachinesRouteName;
  onNavigate: (route: PageRoute) => void;
}

const SIMPLE_MACHINES_TOPICS: { name: SimpleMachinesRouteName; label: string }[] = [
  { name: 'simple-machines-overview', label: '1. Genel Avantajlar' },
  { name: 'pulleys', label: '2. Makaralar ve Palangalar' },
  { name: 'inclined-plane-screw', label: '3. Eğik Düzlem ve Vida' },
  { name: 'gears-belts', label: '4. Dişliler ve Kasnaklar' },
  { name: 'wheel-axle', label: '5. Çıkrık' },
  { name: 'compound-machines', label: '6. Bileşik Makineler' },
];

export default function SimpleMachinesUnitNav({
  active,
  onNavigate,
}: SimpleMachinesUnitNavProps) {
  return (
    <nav
      aria-label="Basit Makineler ünite konuları"
      className="flex flex-wrap gap-2 border-b border-slate-200 bg-[#F8FAFC] px-4 py-3 sm:px-5 dark:border-slate-800 dark:bg-slate-950"
    >
      {SIMPLE_MACHINES_TOPICS.map((topic) => {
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
