import { useMemo, useState } from 'react';
import {
  ArrowDown,
  BookOpen,
  Calendar,
  Check,
  Download,
  Eye,
  FileText,
  FlaskConical,
  Gift,
  Heart,
  Sparkles,
  X,
} from 'lucide-react';
import {
  GiftCategory,
  NEW_YEAR_GIFTS,
  NewYearGiftItem,
} from '../data/newYearGifts';
import { PageRoute } from '../types/lgs';
import MathCalendarInteractive from './MathCalendarInteractive';
import ShareBar from './ShareBar';

interface NewYearGiftsPageProps {
  onNavigate: (route: PageRoute) => void;
}

const CATEGORY_TABS: { id: 'all' | GiftCategory; label: string; count: number }[] = [
  { id: 'all', label: 'Tümü', count: NEW_YEAR_GIFTS.length },
  {
    id: 'takvim',
    label: '2027 Takvimleri',
    count: NEW_YEAR_GIFTS.filter((g) => g.category === 'takvim').length,
  },
  {
    id: 'rehber',
    label: 'Rehber & Takip',
    count: NEW_YEAR_GIFTS.filter((g) => g.category === 'rehber').length,
  },
  {
    id: 'etkinlik',
    label: 'Deney Kitapçığı',
    count: NEW_YEAR_GIFTS.filter((g) => g.category === 'etkinlik').length,
  },
];

function getCategoryIcon(category: GiftCategory) {
  if (category === 'takvim') return Calendar;
  if (category === 'etkinlik') return FlaskConical;
  return BookOpen;
}

export default function NewYearGiftsPage({ onNavigate }: NewYearGiftsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | GiftCategory>('all');
  const [previewGift, setPreviewGift] = useState<NewYearGiftItem | null>(null);

  const mathGift = NEW_YEAR_GIFTS[0];

  const filteredGifts = useMemo(() => {
    if (selectedCategory === 'all') return NEW_YEAR_GIFTS;
    return NEW_YEAR_GIFTS.filter((g) => g.category === selectedCategory);
  }, [selectedCategory]);

  const totalPages = useMemo(
    () => NEW_YEAR_GIFTS.reduce((sum, item) => sum + item.pageCount, 0),
    []
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Hero — 2027 Yeni Yıl Kutlama ve Mesaj Kartı */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#991B1B] via-[#881337] to-[#450A0A] p-6 text-white shadow-xl sm:p-10 lg:p-12">
        {/* Dekoratif Altın / Kırmızı Işık Dokuları */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-amber-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-rose-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 12% 22%, #FCD34D 1.5px, transparent 1.5px), radial-gradient(circle at 82% 18%, #FDE68A 2px, transparent 2px), radial-gradient(circle at 68% 78%, #FCA5A5 1.5px, transparent 1.5px), radial-gradient(circle at 28% 72%, #FCD34D 1.5px, transparent 1.5px), radial-gradient(circle at 91% 58%, #FFFFFF 1.5px, transparent 1.5px)',
            backgroundSize: '260px 260px',
          }}
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 shadow-md">
                <img
                  src="/assets/aistudio/rlgs-akademi-profil-800_993df029.png"
                  alt="RLGS Akademi"
                  className="h-full w-full rounded-full object-cover"
                />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/15 px-3.5 py-1 text-xs font-bold tracking-wide text-amber-200">
                <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                <span>2027 Yeni Yıl Hediyeleri</span>
              </span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              Mutlu, Sağlıklı ve Başarılı Bir{' '}
              <span className="text-amber-300">2027</span> Dileriz!
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-rose-50/95 sm:text-[17px]">
              Yeni bir yıl; yeni umutlar, taze hedefler ve birlikte atılacak güzel adımlar
              demek. 2027 yılına özel hazırladığımız <strong>9 ücretsiz PDF hediye</strong> ve{' '}
              <strong>interaktif 2027 LGS Matematik Takvimi</strong> ile tüm yıl yanındayız.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('interaktif-matematik-takvimi')}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-amber-400 px-5 text-sm font-bold text-slate-950 shadow-md transition-colors hover:bg-amber-300"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Matematik Takvimini Aç</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('tum-pdf-hediyeler')}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
                <span>9 PDF Hediyeyi Gör</span>
              </button>
            </div>

            <div className="mt-7 grid max-w-lg grid-cols-3 gap-3 border-t border-white/15 pt-5">
              <div>
                <p className="text-2xl font-black text-amber-300 tabular-nums">9</p>
                <p className="text-xs font-medium text-rose-100/85">Ücretsiz PDF Hediye</p>
              </div>
              <div>
                <p className="text-2xl font-black text-amber-300 tabular-nums">{totalPages}</p>
                <p className="text-xs font-medium text-rose-100/85">Toplam Sayfa</p>
              </div>
              <div>
                <p className="text-2xl font-black text-amber-300 tabular-nums">23</p>
                <p className="text-xs font-medium text-rose-100/85">İnteraktif Hafta</p>
              </div>
            </div>
          </div>

          {/* Sağ Bölüm — İçten 2027 Yeni Yıl Mesajı */}
          <div className="rounded-3xl border border-amber-300/30 bg-white/10 p-6 backdrop-blur-md sm:p-7 lg:col-span-5">
            <div className="flex items-center gap-2 text-amber-300">
              <Heart className="h-5 w-5 fill-amber-300" aria-hidden="true" />
              <span className="text-xs font-extrabold tracking-widest uppercase">
                2027 Yeni Yıl Mesajımız
              </span>
            </div>

            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-rose-50/95">
              <p className="font-semibold text-white">
                Sevgili öğrenciler, kıymetli veliler ve değerli öğretmenler,
              </p>
              <p>
                2027 yılının size ve sevdiklerinize öncelikle <strong>sağlık</strong>, huzur,
                kahkaha dolu günler ve gönlünüzden geçen tüm güzellikleri getirmesini diliyoruz.
              </p>
              <p>
                Her büyük yolculuk küçük ama düzenli adımlarla güzelleşir. Bazen yorulduğunda
                derin bir nefes al, merakını canlı tut ve kendine güvenmekten hiç vazgeçme.
                Çünkü senin emeğin ve çaban, tek bir sınavın sonucundan çok daha değerlidir.
              </p>
              <p>
                13 Haziran 2027’de hayal ettiğin okulun kapısına yürürken; sağlıklı bir beden,
                dinlenmiş bir zihin, mutlu bir aile ortamı ve gurur duyacağın bir yıl seninle
                olsun.
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
              <div>
                <p className="text-sm font-extrabold text-amber-300">Mutlu Yıllar 2027!</p>
                <p className="text-xs text-rose-100/80">RLGS Akademi · Keşfet, dene, öğren.</p>
              </div>
              <Sparkles className="h-6 w-6 text-amber-300" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* Paylaşım Çubuğu */}
      <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-medium text-slate-600 sm:text-sm dark:text-slate-300">
          Bu 9 ücretsiz 2027 PDF hediyeyi sınıf grubunda ve arkadaşlarınla paylaşabilirsin.
        </p>
        <ShareBar
          compact
          label="Hediyeleri Paylaş"
          title="RLGS Akademi — 2027 Yeni Yıl Hediyeleri"
          text="2027 LGS Matematik, Fen, Türkçe, İngilizce ve Cumhuriyet takvimleri, Deneme Takip Defteri, Rehberlik Kitapçığı, Veli Rehberi ve Evde 10 Deney PDF'leri ücretsiz!"
          url={
            typeof window !== 'undefined'
              ? `${window.location.origin}/yeni-yil-hediyeleri`
              : '/yeni-yil-hediyeleri'
          }
        />
      </div>

      {/* İnteraktif 2027 LGS Matematik Takvimi */}
      <div className="mt-10">
        <MathCalendarInteractive
          pdfPath={mathGift.pdfPath}
          downloadName={mathGift.downloadName}
          onPreviewPdf={() => setPreviewGift(mathGift)}
        />
      </div>

      {/* Tüm PDF Hediyeler (9 Dosya) */}
      <section id="tum-pdf-hediyeler" className="mt-14 scroll-mt-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-700 dark:bg-red-950/60 dark:text-red-300">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ücretsiz Yazdırılabilir Arşiv</span>
            </span>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              2027 Yeni Yıl PDF Hediyeleri (9 Kitapçık & Takvim)
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              İster hemen sayfa içinde incele, ister indirip yazdırarak çalışma masanda kullan.
            </p>
          </div>
        </div>

        {/* Kategori Filtreleri */}
        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="PDF kategorileri">
          {CATEGORY_TABS.map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                  active
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-red-300 hover:bg-red-50 hover:text-red-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-red-700'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold tabular-nums ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 9 PDF Kart Izgarası */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredGifts.map((gift) => {
            const Icon = getCategoryIcon(gift.category);
            return (
              <article
                key={gift.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                {/* Renkli Üst Kapak Şeridi */}
                <div
                  className={`relative bg-gradient-to-br p-5 text-white ${gift.accentGradient}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-bold backdrop-blur-sm">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{gift.categoryLabel}</span>
                    </span>
                    <span className="rounded-lg bg-amber-400 px-2 py-0.5 text-[10px] font-extrabold text-slate-950">
                      {gift.pageCount} sayfa
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold leading-snug text-white">
                    {gift.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/85">{gift.subtitle}</p>
                </div>

                {/* Kart Gövdesi */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${gift.accentBorder} ${gift.accentBgSoft} ${gift.accentText}`}
                      >
                        {gift.badge}
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                        Ücretsiz PDF
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                      {gift.description}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {gift.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Aksiyon Butonları */}
                  <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setPreviewGift(gift)}
                      className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-bold text-slate-700 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-red-700 dark:hover:bg-red-950/40"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>İncele</span>
                    </button>
                    <a
                      href={gift.pdfPath}
                      download={gift.downloadName}
                      className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-600 px-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-red-700"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>PDF İndir</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Alt Çağrı Kartı */}
      <section className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50/80 p-6 sm:flex-row sm:items-center dark:border-amber-800/50 dark:bg-amber-950/25">
        <div>
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Hazırlığına online denemelerle hız kat
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Takviminde işaretlediğin konuları anında test et ve yanlış defterine kaydet.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exams' })}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-red-600 px-4 text-xs font-bold text-white transition-colors hover:bg-red-700"
          >
            Denemeleri Aç
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'calculator' })}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-xs font-bold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            Puan Hesapla
          </button>
        </div>
      </section>

      {/* Sayfa İçi PDF Önizleme Modalı */}
      {previewGift && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-preview-title"
          onClick={() => setPreviewGift(null)}
        >
          <div
            className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-white shadow-2xl dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3 sm:px-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="min-w-0">
                <h3
                  id="pdf-preview-title"
                  className="truncate text-sm font-extrabold text-slate-900 sm:text-base dark:text-white"
                >
                  {previewGift.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {previewGift.categoryLabel} · {previewGift.pageCount} sayfa · Ücretsiz PDF
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={previewGift.pdfPath}
                  download={previewGift.downloadName}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-red-600 px-3.5 text-xs font-bold text-white transition-colors hover:bg-red-700"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>İndir</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewGift(null)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  aria-label="Önizlemeyi kapat"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-slate-100 dark:bg-slate-950">
              <iframe
                src={`${previewGift.pdfPath}#view=FitH`}
                title={previewGift.title}
                className="h-full w-full border-0"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-4 py-2 text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              <span>
                PDF görünmüyorsa tarayıcınız yerleşik PDF okuyucuyu desteklemiyor olabilir; sağ üstten
                indirebilirsiniz.
              </span>
              <a
                href={previewGift.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-red-700 hover:underline dark:text-red-300"
              >
                Yeni sekmede aç
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
