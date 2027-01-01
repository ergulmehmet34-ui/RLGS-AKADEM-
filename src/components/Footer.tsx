import { ExternalLink, Instagram, Youtube } from 'lucide-react';
import { SUBJECTS } from '../data/subjects';
import { PageRoute } from '../types/lgs';
import BrandLogo from './BrandLogo';
import PWAInstallButton from './PWAInstallButton';
import ShareBar from './ShareBar';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

const CORE_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Ana Sayfa', route: { name: 'home' } },
  { label: 'Tüm Dersler', route: { name: 'subjects' } },
  { label: 'Deneyler', route: { name: 'experiments' } },
  { label: 'Su Cenderesi Deneyi', route: { name: 'hydraulic-press-lab' } },
  { label: 'Gaz Basıncı Deneyi', route: { name: 'gas-pressure-lab' } },
  { label: 'U Borulu Manometre', route: { name: 'liquid-manometer-lab' } },
  { label: 'Kaldıraçlar Deneyi', route: { name: 'levers-lab' } },
  { label: 'Kare Alanı ve Kenar Bulma', route: { name: 'square-area-side-lab' } },
  { label: 'Asal Çarpan Animasyonu', route: { name: 'prime-factor-animation-lab' } },
  { label: 'Denemeler ve Testler', route: { name: 'exams' } },
  { label: 'Arkadaş Düellosu', route: { name: 'duel' } },
  { label: 'Yeni Yıl Hediyeleri (2027)', route: { name: 'new-year-gifts' } },
  { label: 'Yanlış Defteri', route: { name: 'mistakes' } },
  { label: 'Kitapçıklar (PDF & Flipbook)', route: { name: 'booklets' } },
  { label: 'Afişler ve PDF’ler', route: { name: 'printables' } },
  { label: 'Genel Sıralama', route: { name: 'ranking' } },
  { label: '7. Sınıf Bölümü', route: { name: 'grade7-hub' } },
  { label: 'LGS Puan Hesaplama', route: { name: 'calculator' } },
  { label: 'Haftalık Çalışma Planı', route: { name: 'planner' } },
  { label: 'LGS Rehberlik', route: { name: 'guidance' } },
];

const WRITTEN_EXAM_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Fen Bilimleri Yazılı', route: { name: 'fen-written-exam-1-2' } },
  { label: 'Türkçe Yazılı', route: { name: 'turkce-written-exam-1-2' } },
  { label: 'Matematik Yazılı', route: { name: 'matematik-written-exam-1-2' } },
  { label: 'İnkılap Tarihi Yazılı', route: { name: 'inkilap-written-exam-1-2' } },
  { label: 'Din Kültürü Yazılı', route: { name: 'din-written-exam-1-2' } },
  { label: 'İngilizce Yazılı', route: { name: 'ingilizce-written-exam-1-2' } },
];

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-amber-500/25 bg-white dark:bg-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate({ name: 'home' })}
              className="transition-opacity hover:opacity-85"
            >
              <BrandLogo size="md" subtitle="8. Sınıf LGS Hazırlık" />
            </button>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              LGS ve 7. sınıf hazırlığında tüm dersleri tek bir düzenli çatı altında toplayan
              konu anlatımı, etkileşimli çalışma, deneme ve planlama platformu.
            </p>

            <div className="mt-5">
              <h3 className="text-xs font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
                Birlikte Çalışılanlar
              </h3>
              <div className="mt-3 flex flex-col gap-2.5 sm:max-w-[260px]">
                <a
                  href="https://www.instagram.com/rlgsakademi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2.5 rounded-lg border border-pink-200 bg-pink-50 px-3 py-2 text-xs font-semibold text-[#A21C67] transition-colors hover:border-pink-400 hover:bg-pink-100 dark:border-pink-800/60 dark:bg-pink-950/30 dark:text-pink-300 dark:hover:bg-pink-900/40"
                >
                  <span className="inline-flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white">
                      <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>RLGS Akademi · Instagram</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#C13584] dark:text-pink-400" aria-hidden="true" />
                </a>
                <a
                  href="https://www.youtube.com/@snrszfen7738"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-[#B91C1C] transition-colors hover:border-red-400 hover:bg-red-100 dark:border-red-800/70 dark:bg-red-950/40 dark:text-red-300 dark:hover:bg-red-900/40"
                >
                  <span className="inline-flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#FF0000] text-white">
                      <Youtube className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>SınırsızFen · YouTube</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#CC0000] dark:text-red-400" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-5 sm:max-w-[300px]">
              <ShareBar
                compact
                label="Arkadaşınla Paylaş"
                title="RLGS Akademi — LGS Tüm Dersler"
                text="LGS için konu özetleri, interaktif deneyler, ücretsiz PDF kitapçıklar ve denemeler tek yerde! RLGS Akademi'ye göz at:"
                url={
                  typeof window !== 'undefined'
                    ? `${window.location.origin}/`
                    : '/'
                }
              />
            </div>

            <div className="mt-4 sm:max-w-[300px]">
              <PWAInstallButton compact />
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Sayfalar</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {CORE_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="text-left transition-colors hover:text-slate-900 dark:hover:text-slate-100"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">1. Dönem 2. Yazılı</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {WRITTEN_EXAM_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="text-left transition-colors hover:text-slate-900 dark:hover:text-slate-100"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Dersler</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {SUBJECTS.map((subject) => (
                <li key={subject.slug}>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ name: 'subject-detail', slug: subject.slug })
                    }
                    className="text-left transition-colors hover:text-slate-900 dark:hover:text-slate-100"
                  >
                    {subject.shortName}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:text-slate-400">
          <p>© 2026 RLGS Akademi. Tüm hakları saklıdır.</p>
          <p>İlerleme, not ve çalışma planınız tarayıcınızda yerel olarak saklanır.</p>
        </div>
      </div>
    </footer>
  );
}
