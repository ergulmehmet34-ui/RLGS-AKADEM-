import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  FlaskConical,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { BOOKLETS } from '../data/booklets';
import { ING8_KESIF_BOOK } from '../data/ing8Kesif';
import { INTERACTIVE_LAB_GROUPS } from '../data/interactiveLabs';
import { MAT8_KESIF_BOOK } from '../data/mat8Kesif';
import { MENTAL_CHAPTERS } from '../data/mentalMath';
import { SCIENCE_EXPERIMENTS } from '../data/scienceLife';
import { SCIENCE_PATH_STOPS } from '../data/sciencePath';
import { STEP_UP_UNITS } from '../data/stepUp8';
import { SUBJECTS } from '../data/subjects';
import { TR8_KESIF_BOOK } from '../data/tr8Kesif';
import { PageRoute } from '../types/lgs';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
}

type SearchCategory =
  | 'Sayfa'
  | 'Ders & Ünite'
  | 'İnteraktif'
  | 'Kitapçık'
  | 'Keşif'
  | 'Deney'
  | 'Kolay İşlem'
  | 'Step Up 8';

interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  category: SearchCategory;
  keywords: string;
  route: PageRoute;
  priority: number;
}

const MAX_RESULTS = 30;

function normalizeTr(value: string): string {
  return value
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/â/g, 'a')
    .replace(/î/g, 'i')
    .replace(/û/g, 'u');
}

function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  const quickPages: {
    id: string;
    title: string;
    subtitle: string;
    keywords: string;
    route: PageRoute;
    category: SearchCategory;
  }[] = [
    {
      id: 'page-exams',
      title: 'Denemeler',
      subtitle: 'LGS deneme sınavları ve branş testleri',
      keywords: 'deneme sinav test karma sozel sayisal aralik yeni nesil',
      route: { name: 'exams' },
      category: 'Sayfa',
    },
    {
      id: 'page-experiments',
      title: 'Deneyler ve Simülasyonlar',
      subtitle: 'İnteraktif fen ve matematik laboratuvarları',
      keywords: 'deney simulasyon laboratuvar animasyon fen matematik',
      route: { name: 'experiments' },
      category: 'Sayfa',
    },
    {
      id: 'page-unit-conversion',
      title: 'Birim Çevirme Laboratuvarı',
      subtitle: 'Kütle (kg–mg), alan ve hacim birimleri etkileşimli etkinlik',
      keywords: 'birim cevirme kg gram miligram alan hacim litre m2 m3 cm2 dm3',
      route: { name: 'unit-conversion-lab' },
      category: 'İnteraktif',
    },
    {
      id: 'page-booklets',
      title: 'Kitapçıklar',
      subtitle: 'İndirilebilir PDF çalışma kitapçıkları ve fasiküller',
      keywords: 'kitapcik pdf fasikul indir yazili etkinlik',
      route: { name: 'booklets' },
      category: 'Sayfa',
    },
    {
      id: 'page-mental-math',
      title: 'Kolay İşlemler',
      subtitle: 'Zihinden işlem teknikleri, hız testleri ve oyunlar',
      keywords: 'kolay islem zihinden matematik hiz testi pratik',
      route: { name: 'mental-math' },
      category: 'Sayfa',
    },
    {
      id: 'page-step-up',
      title: 'Step Up 8',
      subtitle: '8. sınıf İngilizce kelime, diyalog ve quiz kitabı',
      keywords: 'step up 8 ingilizce kelime diyalog hikaye quiz',
      route: { name: 'step-up-8' },
      category: 'Sayfa',
    },
    {
      id: 'page-science-life',
      title: 'Bilim ve Yaşam',
      subtitle: 'Evde yapılabilen deneyler ve bilimsel rozetler',
      keywords: 'bilim ve yasam deney gozlem rozet 15 gun 30 gun',
      route: { name: 'science-life' },
      category: 'Sayfa',
    },
    {
      id: 'page-science-path',
      title: 'Bilim Yolu',
      subtitle: '8. sınıf Fen Bilimleri keşif kitabı ve etkileşimli duraklar',
      keywords: 'bilim yolu fen kesif kitabi durak flash kart',
      route: { name: 'science-path' },
      category: 'Sayfa',
    },
    {
      id: 'page-grade7',
      title: '7. Sınıf Yazılı Merkezi',
      subtitle: '7. sınıf tüm dersler 1. dönem 2. yazılı hazırlık',
      keywords: '7 sinif yazili turkce matematik fen sosyal din ingilizce',
      route: { name: 'grade7-hub' },
      category: 'Sayfa',
    },
    {
      id: 'page-ranking',
      title: 'Sıralama',
      subtitle: 'Deneme sonuçları ve genel öğrenci sıralaması',
      keywords: 'siralama liderlik tablosu skor puan',
      route: { name: 'ranking' },
      category: 'Sayfa',
    },
    {
      id: 'page-calculator',
      title: 'Puan Hesapla',
      subtitle: 'LGS net, puan ve yüzdelik dilim hesaplayıcı',
      keywords: 'puan hesapla net yuzdelik dilim lgs',
      route: { name: 'calculator' },
      category: 'Sayfa',
    },
    {
      id: 'page-planner',
      title: 'Çalışma Planı',
      subtitle: 'Haftalık ders çalışma programı ve görev takibi',
      keywords: 'calisma plani program takvim gorev hedef',
      route: { name: 'planner' },
      category: 'Sayfa',
    },
    {
      id: 'page-guidance',
      title: 'Rehberlik',
      subtitle: 'Sınav stratejileri, öğrenci ve veli rehberleri',
      keywords: 'rehberlik tatil ogrenci veli strateji motivasyon',
      route: { name: 'guidance' },
      category: 'Sayfa',
    },
    {
      id: 'page-mistakes',
      title: 'Yanlış Defteri',
      subtitle: 'Yanlış yapılan soruların tekrarı ve takibi',
      keywords: 'yanlis defteri tekrar eksik soru',
      route: { name: 'mistakes' },
      category: 'Sayfa',
    },
  ];

  for (const page of quickPages) {
    entries.push({
      id: page.id,
      title: page.title,
      subtitle: page.subtitle,
      category: page.category,
      keywords: `${page.title} ${page.subtitle} ${page.keywords}`,
      route: page.route,
      priority: 10,
    });
  }

  for (const subject of SUBJECTS) {
    entries.push({
      id: `subject-${subject.slug}`,
      title: subject.name,
      subtitle: `${subject.sessionLabel} • ${subject.questionCount} soru • Katsayı ${subject.coefficient}`,
      category: 'Ders & Ünite',
      keywords: `${subject.name} ${subject.shortName} ${subject.description} ${subject.sessionLabel}`,
      route: { name: 'subject-detail', slug: subject.slug },
      priority: 9,
    });

    for (const unit of subject.units) {
      entries.push({
        id: `unit-${subject.slug}-${unit.id}`,
        title: `${subject.shortName}: ${unit.title}`,
        subtitle: `${unit.order}. Ünite • ${unit.durationMinutes} dk`,
        category: 'Ders & Ünite',
        keywords: `${subject.name} ${subject.shortName} ${unit.title} ${unit.summary}`,
        route: { name: 'subject-detail', slug: subject.slug, unitId: unit.id },
        priority: 7,
      });
    }
  }

  for (const group of INTERACTIVE_LAB_GROUPS) {
    for (let i = 0; i < group.items.length; i += 1) {
      const item = group.items[i];
      entries.push({
        id: `lab-${group.unitId}-${i}`,
        title: item.label,
        subtitle: `${group.unitTitle} • İnteraktif çalışma`,
        category: 'İnteraktif',
        keywords: `${item.label} ${group.unitTitle} ${group.description} ${group.subjectSlug}`,
        route: item.route,
        priority: 8,
      });
    }
  }

  for (const booklet of BOOKLETS) {
    entries.push({
      id: `booklet-${booklet.id}`,
      title: booklet.title,
      subtitle: `${booklet.subjectLabel} • ${booklet.gradeLabel} • ${booklet.pageCount} sayfa`,
      category: 'Kitapçık',
      keywords: `${booklet.title} ${booklet.subtitle} ${booklet.description} ${booklet.subjectLabel} ${booklet.unitLabel} ${booklet.summaryLine} pdf kitapcik`,
      route: { name: 'booklets', bookletId: booklet.id },
      priority: 6,
    });
  }

  for (const exp of SCIENCE_EXPERIMENTS) {
    entries.push({
      id: `sci-exp-${exp.id}`,
      title: exp.title,
      subtitle: `Bilim ve Yaşam • Deney #${exp.id}`,
      category: 'Deney',
      keywords: `${exp.title} ${exp.materialsRaw} ${exp.materials.join(' ')} ${exp.curriculumTopic} bilim yasam deney`,
      route: { name: 'science-life', experimentId: exp.id },
      priority: 6,
    });
  }

  for (const stop of SCIENCE_PATH_STOPS) {
    entries.push({
      id: `sci-stop-${stop.id}`,
      title: `${stop.code} ${stop.title}`,
      subtitle: `Bilim Yolu • ${stop.subtitle}`,
      category: 'Keşif',
      keywords: `${stop.code} ${stop.title} ${stop.subtitle} ${stop.explorePoints.map((p) => p.title).join(' ')} bilim yolu fen kesif`,
      route: { name: 'science-path', stopId: stop.id },
      priority: 7,
    });
  }

  for (const chapter of MENTAL_CHAPTERS) {
    entries.push({
      id: `mental-${chapter.id}`,
      title: chapter.title,
      subtitle: `Kolay İşlemler • ${chapter.gameTitle}`,
      category: 'Kolay İşlem',
      keywords: `${chapter.title} ${chapter.shortTitle} ${chapter.motto} ${chapter.gameTitle} kolay islem zihinden`,
      route: { name: 'mental-math', chapterId: chapter.id },
      priority: 6,
    });
  }

  for (const unit of STEP_UP_UNITS) {
    entries.push({
      id: `stepup-${unit.id}`,
      title: `Unit ${unit.id}: ${unit.title} (${unit.trTitle})`,
      subtitle: `Step Up 8 • ${unit.storyTitle}`,
      category: 'Step Up 8',
      keywords: `${unit.title} ${unit.trTitle} ${unit.storyTitle} ${unit.words.slice(0, 8).map((w) => `${w.en} ${w.tr}`).join(' ')} step up ingilizce`,
      route: { name: 'step-up-8', unitId: unit.id },
      priority: 6,
    });
  }

  const kesifBooks = [ING8_KESIF_BOOK, MAT8_KESIF_BOOK, TR8_KESIF_BOOK];
  for (const book of kesifBooks) {
    entries.push({
      id: `kesif-book-${book.id}`,
      title: book.title,
      subtitle: `${book.gradeLabel} • ${book.totalLabel}`,
      category: 'Keşif',
      keywords: `${book.title} ${book.shortTitle} ${book.subtitle} kesif kitabi`,
      route: { name: book.routeName },
      priority: 8,
    });

    for (const stop of book.stops) {
      entries.push({
        id: `kesif-${book.id}-${stop.id}`,
        title: `${stop.title}`,
        subtitle: `${book.shortTitle} • ${stop.unitTag} • ${stop.subtitle}`,
        category: 'Keşif',
        keywords: `${book.shortTitle} ${stop.unitTag} ${stop.title} ${stop.subtitle} ${stop.tagline} kesif`,
        route: { name: book.routeName, stopId: stop.id },
        priority: 7,
      });
    }
  }

  return entries;
}

const SUGGESTION_QUERIES = [
  'Birim çevirme',
  'Üslü ifadeler',
  'Kareköklü',
  'Basınç',
  'DNA',
  'Friendship',
  'Paragraf',
  'Deneme',
];

function getCategoryStyle(category: SearchCategory): string {
  switch (category) {
    case 'İnteraktif':
      return 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300';
    case 'Ders & Ünite':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300';
    case 'Kitapçık':
      return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300';
    case 'Deney':
      return 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/40 dark:text-cyan-300';
    case 'Keşif':
      return 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300';
    case 'Kolay İşlem':
      return 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300';
    case 'Step Up 8':
      return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300';
    default:
      return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';
  }
}

function getCategoryIcon(category: SearchCategory) {
  switch (category) {
    case 'Deney':
    case 'İnteraktif':
      return FlaskConical;
    case 'Keşif':
      return Compass;
    case 'Kolay İşlem':
      return Sparkles;
    default:
      return BookOpen;
  }
}

export default function SearchModal({ open, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const index = useMemo(() => buildSearchIndex(), []);

  const preparedIndex = useMemo(
    () =>
      index.map((entry) => ({
        entry,
        normTitle: normalizeTr(entry.title),
        normAll: normalizeTr(`${entry.title} ${entry.subtitle} ${entry.keywords} ${entry.category}`),
      })),
    [index],
  );

  const results = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return index.filter((item) => item.priority >= 9).slice(0, 12);
    }

    const normQuery = normalizeTr(trimmed);
    const terms = normQuery.split(/\s+/).filter(Boolean);

    const scored: { entry: SearchEntry; score: number }[] = [];
    for (const item of preparedIndex) {
      if (!terms.every((t) => item.normAll.includes(t))) {
        continue;
      }
      let score = item.entry.priority;
      if (item.normTitle === normQuery) score += 100;
      else if (item.normTitle.startsWith(normQuery)) score += 60;
      else if (item.normTitle.includes(normQuery)) score += 35;

      for (const term of terms) {
        if (item.normTitle.includes(term)) score += 12;
      }
      scored.push({ entry: item.entry, score });
    }

    scored.sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title, 'tr'));
    return scored.slice(0, MAX_RESULTS).map((s) => s.entry);
  }, [index, preparedIndex, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeEl = listRef.current.querySelector<HTMLButtonElement>(
      `[data-search-index="${activeIndex}"]`,
    );
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open]);

  if (!open) return null;

  const selectEntry = (entry: SearchEntry) => {
    onNavigate(entry.route);
    setQuery('');
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0,
      );
      return;
    }
    if (e.key === 'Enter' && results.length > 0) {
      e.preventDefault();
      selectEntry(results[activeIndex] ?? results[0]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/55 px-3 pt-16 sm:pt-24 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Site içi arama"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-700">
          <Search className="h-5 w-5 shrink-0 text-slate-400 dark:text-slate-500" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Konu, ünite, deney, kitapçık veya keşif durağı ara..."
            aria-label="Arama terimi"
            className="w-full bg-transparent text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Aramayı temizle"
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-700 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            ESC
          </button>
        </div>

        {!query.trim() && (
          <div className="border-b border-slate-100 px-4 py-2.5 dark:border-slate-800">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
              Hızlı Aramalar
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTION_QUERIES.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => {
                    setQuery(suggestion);
                    inputRef.current?.focus();
                  }}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-amber-600/60 dark:hover:bg-amber-900/30 dark:hover:text-amber-300"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        <div
          ref={listRef}
          className="max-h-[60vh] overflow-y-auto p-2"
          role="listbox"
          aria-label="Arama sonuçları"
        >
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                &ldquo;{query}&rdquo; için sonuç bulunamadı.
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Farklı bir anahtar kelime ya da ünite adı deneyebilirsin.
              </p>
            </div>
          ) : (
            results.map((entry, idx) => {
              const Icon = getCategoryIcon(entry.category);
              const isActive = idx === activeIndex;
              return (
                <button
                  key={entry.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  data-search-index={idx}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => selectEntry(entry)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                    isActive
                      ? 'bg-amber-50 text-slate-900 dark:bg-slate-800 dark:text-slate-100'
                      : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${getCategoryStyle(entry.category)}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{entry.title}</p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {entry.subtitle}
                    </p>
                  </div>
                  <span
                    className={`hidden sm:inline-flex shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold ${getCategoryStyle(entry.category)}`}
                  >
                    {entry.category}
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-opacity ${
                      isActive ? 'text-amber-600 opacity-100 dark:text-amber-400' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-4 py-2 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
          <span>
            {query.trim() ? `${results.length} sonuç gösteriliyor` : 'Öne çıkan sayfalar'}
          </span>
          <span className="hidden sm:inline">
            ↑↓ ile seç • Enter ile aç • ESC ile kapat
          </span>
        </div>
      </div>
    </div>
  );
}
