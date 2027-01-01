import {
  ANSWER_KEY_SUMMARY,
  BEAUFORT_ROWS,
  CLIMATE_CLASSIFY_ITEMS,
  CLIMATE_TRUE_FALSE,
  EVAL_TEST_QUESTIONS,
  PRECIPITATION_ROWS,
  PRESSURE_COMPARE_ROWS,
  SEASON_DATES_TABLE,
  SEASONS_FILL_BLANKS,
  SEASONS_TRUE_FALSE,
  TEST_1_QUESTIONS,
  TEST_2_QUESTIONS,
  TILT_SCENARIO_ROWS,
  WORKBOOK_META,
  WorkbookQuizItem,
} from '../data/fenUnit1Workbook';

interface FenUnit1WorkbookViewProps {
  inkSaver: boolean;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

function PageFrame({
  pageNumber,
  sectionLabel,
  title,
  accent,
  inkSaver,
  children,
}: {
  pageNumber: number;
  sectionLabel: string;
  title: string;
  accent: string;
  inkSaver: boolean;
  children: React.ReactNode;
}) {
  return (
    <article
      className={`printable-sheet workbook-page mx-auto w-full max-w-[794px] rounded-xl border border-slate-200 bg-white text-slate-900 shadow-sm print:max-w-none print:rounded-none print:border-0 print:shadow-none ${
        inkSaver ? 'grayscale' : ''
      }`}
    >
      <div
        className="h-2 w-full rounded-t-xl print:rounded-none"
        style={{ backgroundColor: accent }}
      />
      <div className="p-6 sm:p-8 print:p-5">
        <header className="flex flex-col gap-1 border-b-2 border-slate-200 pb-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-wide" style={{ color: accent }}>
              {sectionLabel}
            </p>
            <h2 className="mt-0.5 font-display text-xl font-extrabold tracking-tight text-slate-900">
              {title}
            </h2>
          </div>
          <div className="text-left text-[10.5px] text-slate-500 sm:text-right">
            <p className="font-display font-bold text-slate-900">RLGS Akademi</p>
            <p className="font-mono tabular-nums">
              Fen Bilimleri · 1. Ünite
            </p>
          </div>
        </header>

        <div className="mt-4 space-y-4 text-[12px] leading-relaxed text-slate-800">
          {children}
        </div>

        <footer className="mt-6 flex items-center justify-between border-t border-slate-200 pt-2.5 text-[10.5px] text-slate-500">
          <span>RLGS Akademi · Yazdırılabilir LGS Çalışma Fasikülü</span>
          <span className="font-mono font-semibold tabular-nums text-slate-700">
            Sayfa {pageNumber} / {WORKBOOK_META.totalPages}
          </span>
        </footer>
      </div>
    </article>
  );
}

function QuizBlock({
  items,
  accent,
}: {
  items: WorkbookQuizItem[];
  accent: string;
}) {
  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 print:grid-cols-2">
      {items.map((q) => (
        <div
          key={q.number}
          className="rounded-lg border border-slate-200 bg-slate-50/50 p-3 break-inside-avoid"
        >
          <p className="font-bold text-slate-900 leading-snug">
            <span
              className="mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded-sm text-[11px] font-bold text-white"
              style={{ backgroundColor: accent }}
            >
              {q.number}
            </span>
            {q.stem}
          </p>
          <ul className="mt-2.5 space-y-1.5 text-[11.5px]">
            {q.options.map((opt, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-slate-400 text-[10px] font-bold text-slate-700">
                  {LETTERS[idx]}
                </span>
                <span className="leading-snug text-slate-800">{opt}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function FenUnit1WorkbookView({
  inkSaver,
}: FenUnit1WorkbookViewProps) {
  const accent = inkSaver ? '#0F172A' : '#047857';
  const headBg = inkSaver ? '#F1F5F9' : '#04785712';

  return (
    <div className="space-y-8 print:space-y-0">
      {/* SAYFA 1: Kapak Özeti + Mevsimlerin Oluşumu */}
      <PageFrame
        pageNumber={1}
        sectionLabel="8. Sınıf Fen Bilimleri · Çalışma Fasikülü"
        title="Mevsimlerin Oluşumu — Konu Özeti"
        accent={accent}
        inkSaver={inkSaver}
      >
        <div className="rounded-lg border border-slate-300 bg-slate-50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="font-display text-lg font-extrabold text-slate-900">
                {WORKBOOK_META.title}
              </h1>
              <p className="text-[11.5px] font-medium text-slate-600">
                {WORKBOOK_META.subtitle}
              </p>
            </div>
            <p className="rounded-md border border-slate-300 bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-slate-800">
              {WORKBOOK_META.term}
            </p>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 border-t border-slate-200 pt-2.5 text-[11px] text-slate-700 sm:grid-cols-4 print:grid-cols-4">
            <span><strong>s. 1:</strong> Mevsimler Özeti</span>
            <span><strong>s. 2:</strong> Mevsimler Etkinlik</span>
            <span><strong>s. 3:</strong> İklim Özeti</span>
            <span><strong>s. 4:</strong> İklim Etkinlik</span>
            <span><strong>s. 5:</strong> Konu Testi 1</span>
            <span><strong>s. 6:</strong> Konu Testi 2</span>
            <span><strong>s. 7:</strong> Değerlendirme</span>
            <span><strong>s. 8:</strong> Cevap Anahtarı</span>
          </div>
        </div>

        <section>
          <h3 className="font-display text-sm font-bold text-slate-900">
            1. Mevsimlerin Oluşumunun İki Temel Nedeni
          </h3>
          <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
              <p className="font-bold text-slate-900">Eksen Eğikliği (23°27’)</p>
              <p className="mt-1 text-[11.5px] text-slate-700">
                Dünya’nın dönme ekseni yörünge düzlemine eğiktir. Bu nedenle yıl
                boyunca Güneş ışınlarının geliş açısı ve gece–gündüz süreleri değişir.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
              <p className="font-bold text-slate-900">Yıllık Hareket (Dolanma)</p>
              <p className="mt-1 text-[11.5px] text-slate-700">
                Dünya Güneş etrafında batıdan doğuya 365 gün 6 saatte dolanır.
                <strong> Dikkat:</strong> Güneş’e yaklaşıp uzaklaşma mevsim nedeni değildir!
              </p>
            </div>
          </div>
        </section>

        <section>
          <h3 className="font-display text-sm font-bold text-slate-900">
            2. Dört Kritik Tarih ve Yarım Küreler
          </h3>
          <table className="mt-2 w-full border-collapse text-left text-[11.5px]">
            <thead>
              <tr style={{ backgroundColor: headBg }}>
                <th className="border border-slate-300 px-2.5 py-2 font-bold">Tarih</th>
                <th className="border border-slate-300 px-2.5 py-2 font-bold">Dik Geldiği Yer</th>
                <th className="border border-slate-300 px-2.5 py-2 font-bold">Kuzey Yarım Küre</th>
                <th className="border border-slate-300 px-2.5 py-2 font-bold">Güney Yarım Küre</th>
              </tr>
            </thead>
            <tbody>
              {SEASON_DATES_TABLE.map((row) => (
                <tr key={row[0]} className="even:bg-slate-50/70">
                  {row.map((cell, i) => (
                    <td
                      key={i}
                      className={`border border-slate-300 px-2.5 py-2 ${
                        i === 0 ? 'font-bold text-slate-900 whitespace-nowrap' : ''
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="rounded-lg border border-slate-300 bg-slate-50 p-3.5">
          <h3 className="font-display text-sm font-bold text-slate-900">
            3. Geliş Açısı, Aydınlanma Alanı ve Enerji İlişkisi
          </h3>
          <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 text-[11.5px]">
            <div className="rounded-md border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Dik / Büyük Açı ile Gelirse</p>
              <p className="mt-1 text-slate-700">
                Aydınlanan alan <strong>küçülür</strong> · Birim alana düşen enerji{' '}
                <strong>artar</strong> · Gölge boyu <strong>kısalır</strong> · Sıcaklık yüksektir.
              </p>
            </div>
            <div className="rounded-md border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-slate-900">Eğik / Küçük Açı ile Gelirse</p>
              <p className="mt-1 text-slate-700">
                Aydınlanan alan <strong>büyür</strong> · Birim alana düşen enerji{' '}
                <strong>azalır</strong> · Gölge boyu <strong>uzar</strong> · Sıcaklık düşüktür.
              </p>
            </div>
          </div>
          <p className="mt-2.5 text-[11px] text-slate-600">
            <strong>Günberi (3 Ocak):</strong> ~147,5 milyon km (en yakın, hız en fazla) ·{' '}
            <strong>Günöte (4 Temmuz):</strong> ~152,5 milyon km (en uzak, hız en az).
          </p>
        </section>
      </PageFrame>

      {/* SAYFA 2: Mevsimlerin Oluşumu — Etkinlikler */}
      <PageFrame
        pageNumber={2}
        sectionLabel="Bölüm 1 · Uygulama ve Etkinlikler"
        title="Mevsimlerin Oluşumu — Etkinlik Sayfası"
        accent={accent}
        inkSaver={inkSaver}
      >
        <section>
          <h3 className="font-display text-sm font-bold text-slate-900">
            Etkinlik 1 · Boşluk Doldurma
          </h3>
          <div className="mt-2 space-y-2.5 rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 text-[12px]">
            {SEASONS_FILL_BLANKS.map((line) => (
              <p key={line} className="leading-relaxed text-slate-800">
                {line}
              </p>
            ))}
          </div>
        </section>

        <section>
          <h3 className="font-display text-sm font-bold text-slate-900">
            Etkinlik 2 · Doğru mu, Yanlış mı?
          </h3>
          <table className="mt-2 w-full border-collapse text-left text-[11.5px]">
            <thead>
              <tr style={{ backgroundColor: headBg }}>
                <th className="border border-slate-300 px-2.5 py-2 font-bold">İfade</th>
                <th className="w-16 border border-slate-300 px-2 py-2 text-center font-bold">D</th>
                <th className="w-16 border border-slate-300 px-2 py-2 text-center font-bold">Y</th>
              </tr>
            </thead>
            <tbody>
              {SEASONS_TRUE_FALSE.map((stmt) => (
                <tr key={stmt} className="even:bg-slate-50/70">
                  <td className="border border-slate-300 px-2.5 py-2">{stmt}</td>
                  <td className="border border-slate-300 px-2 py-2 text-center">
                    <span className="inline-block h-4 w-4 rounded-xs border border-slate-400" />
                  </td>
                  <td className="border border-slate-300 px-2 py-2 text-center">
                    <span className="inline-block h-4 w-4 rounded-xs border border-slate-400" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <h3 className="font-display text-sm font-bold text-slate-900">
            Etkinlik 3 · Eksen Eğikliği Değişirse Ne Olur?
          </h3>
          <table className="mt-2 w-full border-collapse text-left text-[11.5px]">
            <thead>
              <tr style={{ backgroundColor: headBg }}>
                <th className="border border-slate-300 px-2.5 py-2 font-bold">Eksen Eğikliği</th>
                <th className="border border-slate-300 px-2.5 py-2 font-bold">Dik Geldiği Bölge</th>
                <th className="border border-slate-300 px-2.5 py-2 font-bold">Gece–Gündüz Durumu</th>
                <th className="border border-slate-300 px-2.5 py-2 font-bold">Mevsimsel Sonuç</th>
              </tr>
            </thead>
            <tbody>
              {TILT_SCENARIO_ROWS.map((row) => (
                <tr key={row[0]} className="even:bg-slate-50/70">
                  {row.map((cell, i) => (
                    <td
                      key={i}
                      className={`border border-slate-300 px-2.5 py-2 ${
                        i === 0 ? 'font-bold text-slate-900 whitespace-nowrap' : ''
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="rounded-lg border border-slate-300 p-3.5">
          <p className="text-[11.5px] font-bold text-slate-900">
            Kendi Cümlelerinle Özetle (Kalemle Doldur):
          </p>
          <p className="mt-1 text-[11px] text-slate-600">
            Neden yaz mevsimi yaşarken Dünya Güneş’e daha uzak (4 Temmuz) olabilir?
          </p>
          <div className="mt-4 space-y-5">
            <div className="border-b border-dashed border-slate-400" />
            <div className="border-b border-dashed border-slate-400" />
          </div>
        </section>
      </PageFrame>

      {/* SAYFA 3: İklim ve Hava Hareketleri — Konu Özeti */}
      <PageFrame
        pageNumber={3}
        sectionLabel="Bölüm 2 · Konu Özeti"
        title="İklim ve Hava Hareketleri — Konu Özeti"
        accent={accent}
        inkSaver={inkSaver}
      >
        <section>
          <h3 className="font-display text-sm font-bold text-slate-900">
            1. Atmosferin Bileşimi
          </h3>
          <div className="mt-2 grid grid-cols-3 gap-2.5 text-center text-[11.5px]">
            <div className="rounded-lg border border-slate-300 bg-slate-50 p-2.5">
              <p className="font-mono text-base font-extrabold text-slate-900">%78</p>
              <p className="font-semibold text-slate-700">Azot (N₂)</p>
            </div>
            <div className="rounded-lg border border-slate-300 bg-slate-50 p-2.5">
              <p className="font-mono text-base font-extrabold text-slate-900">%21</p>
              <p className="font-semibold text-slate-700">Oksijen (O₂)</p>
            </div>
            <div className="rounded-lg border border-slate-300 bg-slate-50 p-2.5">
              <p className="font-mono text-base font-extrabold text-slate-900">%1</p>
              <p className="font-semibold text-slate-700">Su Buharı · CO₂ · Diğer</p>
            </div>
          </div>
        </section>

        <section>
          <h3 className="font-display text-sm font-bold text-slate-900">
            2. Yüksek Basınç (YB) ve Alçak Basınç (AB) Karşılaştırması
          </h3>
          <table className="mt-2 w-full border-collapse text-left text-[11.5px]">
            <thead>
              <tr style={{ backgroundColor: headBg }}>
                <th className="border border-slate-300 px-2.5 py-2 font-bold">Özellik</th>
                <th className="border border-slate-300 px-2.5 py-2 font-bold">Yüksek Basınç (YB)</th>
                <th className="border border-slate-300 px-2.5 py-2 font-bold">Alçak Basınç (AB)</th>
              </tr>
            </thead>
            <tbody>
              {PRESSURE_COMPARE_ROWS.map((row) => (
                <tr key={row[0]} className="even:bg-slate-50/70">
                  {row.map((cell, i) => (
                    <td
                      key={i}
                      className={`border border-slate-300 px-2.5 py-1.5 ${
                        i === 0 ? 'font-bold text-slate-900' : ''
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-1.5 text-[11px] text-slate-600">
            <strong>Meltem Kuralı:</strong> Gündüz kara hızlı ısınır (AB) → rüzgâr{' '}
            <strong>denizden karaya</strong> eser. Gece kara hızlı soğur (YB) → rüzgâr{' '}
            <strong>karadan denize</strong> eser.
          </p>
        </section>

        <section>
          <h3 className="font-display text-sm font-bold text-slate-900">
            3. Beaufort Rüzgâr Ölçeği
          </h3>
          <table className="mt-2 w-full border-collapse text-left text-[11px]">
            <thead>
              <tr style={{ backgroundColor: headBg }}>
                <th className="w-20 border border-slate-300 px-2.5 py-1.5 font-bold">Bofor No</th>
                <th className="w-24 border border-slate-300 px-2.5 py-1.5 font-bold">Hız (km/h)</th>
                <th className="border border-slate-300 px-2.5 py-1.5 font-bold">Tanım ve Gözlem</th>
              </tr>
            </thead>
            <tbody>
              {BEAUFORT_ROWS.map((row) => (
                <tr key={row[0]} className="even:bg-slate-50/70">
                  <td className="border border-slate-300 px-2.5 py-1.5 font-mono font-bold">{row[0]}</td>
                  <td className="border border-slate-300 px-2.5 py-1.5 font-mono">{row[1]}</td>
                  <td className="border border-slate-300 px-2.5 py-1.5">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <h3 className="font-display text-sm font-bold text-slate-900">
            4. Yağış ve Yoğuşma Türleri
          </h3>
          <table className="mt-2 w-full border-collapse text-left text-[11px]">
            <thead>
              <tr style={{ backgroundColor: headBg }}>
                <th className="border border-slate-300 px-2 py-1.5 font-bold">Oluşum Yeri</th>
                <th className="border border-slate-300 px-2 py-1.5 font-bold">Hâl</th>
                <th className="border border-slate-300 px-2 py-1.5 font-bold">Tür</th>
                <th className="border border-slate-300 px-2 py-1.5 font-bold">Kısa Açıklama</th>
              </tr>
            </thead>
            <tbody>
              {PRECIPITATION_ROWS.map((row) => (
                <tr key={row[2]} className="even:bg-slate-50/70">
                  <td className="border border-slate-300 px-2 py-1.5">{row[0]}</td>
                  <td className="border border-slate-300 px-2 py-1.5">{row[1]}</td>
                  <td className="border border-slate-300 px-2 py-1.5 font-bold text-slate-900">{row[2]}</td>
                  <td className="border border-slate-300 px-2 py-1.5">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </PageFrame>

      {/* SAYFA 4: İklim ve Hava Hareketleri — Etkinlikler */}
      <PageFrame
        pageNumber={4}
        sectionLabel="Bölüm 2 · Uygulama ve Etkinlikler"
        title="İklim ve Hava Hareketleri — Etkinlik Sayfası"
        accent={accent}
        inkSaver={inkSaver}
      >
        <section>
          <h3 className="font-display text-sm font-bold text-slate-900">
            Etkinlik 1 · İklim mi, Hava Olayı mı?
          </h3>
          <table className="mt-2 w-full border-collapse text-left text-[11.5px]">
            <thead>
              <tr style={{ backgroundColor: headBg }}>
                <th className="border border-slate-300 px-2.5 py-2 font-bold">İfade</th>
                <th className="w-20 border border-slate-300 px-2 py-2 text-center font-bold">İklim</th>
                <th className="w-24 border border-slate-300 px-2 py-2 text-center font-bold">Hava Olayı</th>
              </tr>
            </thead>
            <tbody>
              {CLIMATE_CLASSIFY_ITEMS.map((stmt) => (
                <tr key={stmt} className="even:bg-slate-50/70">
                  <td className="border border-slate-300 px-2.5 py-2">{stmt}</td>
                  <td className="border border-slate-300 px-2 py-2 text-center">
                    <span className="inline-block h-4 w-4 rounded-xs border border-slate-400" />
                  </td>
                  <td className="border border-slate-300 px-2 py-2 text-center">
                    <span className="inline-block h-4 w-4 rounded-xs border border-slate-400" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <h3 className="font-display text-sm font-bold text-slate-900">
            Etkinlik 2 · Doğru mu, Yanlış mı?
          </h3>
          <table className="mt-2 w-full border-collapse text-left text-[11.5px]">
            <thead>
              <tr style={{ backgroundColor: headBg }}>
                <th className="border border-slate-300 px-2.5 py-2 font-bold">İfade</th>
                <th className="w-16 border border-slate-300 px-2 py-2 text-center font-bold">D</th>
                <th className="w-16 border border-slate-300 px-2 py-2 text-center font-bold">Y</th>
              </tr>
            </thead>
            <tbody>
              {CLIMATE_TRUE_FALSE.map((stmt) => (
                <tr key={stmt} className="even:bg-slate-50/70">
                  <td className="border border-slate-300 px-2.5 py-2">{stmt}</td>
                  <td className="border border-slate-300 px-2 py-2 text-center">
                    <span className="inline-block h-4 w-4 rounded-xs border border-slate-400" />
                  </td>
                  <td className="border border-slate-300 px-2 py-2 text-center">
                    <span className="inline-block h-4 w-4 rounded-xs border border-slate-400" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="rounded-lg border border-slate-300 bg-slate-50/70 p-3.5 text-[11.5px]">
          <h3 className="font-display text-sm font-bold text-slate-900">
            Etkinlik 3 · İklim Değişikliğine Karşı 3 Bireysel Önlem Yaz
          </h3>
          <p className="mt-1 text-slate-600">
            İpucu: Sera gazları (CO₂, CH₄, N₂O), yenilenebilir enerji, toplu taşıma ve geri dönüşüm.
          </p>
          <div className="mt-3 space-y-5">
            <p className="border-b border-dashed border-slate-400 pb-0.5 text-slate-500">1.</p>
            <p className="border-b border-dashed border-slate-400 pb-0.5 text-slate-500">2.</p>
            <p className="border-b border-dashed border-slate-400 pb-0.5 text-slate-500">3.</p>
          </div>
        </section>
      </PageFrame>

      {/* SAYFA 5: Konu Tarama Testi 1 */}
      <PageFrame
        pageNumber={5}
        sectionLabel="Konu Tarama Testi · 1"
        title="TEST-1 · Mevsimlerin Oluşumu (6 Soru)"
        accent={accent}
        inkSaver={inkSaver}
      >
        <p className="text-[11.5px] text-slate-600">
          Doğru seçeneği daire içine al. Çözümlerin tamamını testin ardından{' '}
          <strong>Sayfa 8’deki cevap anahtarından</strong> kontrol edebilirsin.
        </p>
        <QuizBlock items={TEST_1_QUESTIONS} accent={accent} />
      </PageFrame>

      {/* SAYFA 6: Konu Tarama Testi 2 */}
      <PageFrame
        pageNumber={6}
        sectionLabel="Konu Tarama Testi · 2"
        title="TEST-2 · İklim ve Hava Hareketleri (6 Soru)"
        accent={accent}
        inkSaver={inkSaver}
      >
        <p className="text-[11.5px] text-slate-600">
          Sorularda verilen basınç, nem ve iklim kavramlarını dikkatle karşılaştırarak
          işaretle.
        </p>
        <QuizBlock items={TEST_2_QUESTIONS} accent={accent} />
      </PageFrame>

      {/* SAYFA 7: Ünite Değerlendirme Testi */}
      <PageFrame
        pageNumber={7}
        sectionLabel="1. Ünite Değerlendirme"
        title="Kendimi Deniyorum · Karma Tarama (4 Soru)"
        accent={accent}
        inkSaver={inkSaver}
      >
        <QuizBlock items={EVAL_TEST_QUESTIONS} accent={accent} />

        <div className="rounded-lg border border-slate-300 bg-slate-50 p-4 text-[11.5px]">
          <h3 className="font-display text-sm font-bold text-slate-900">
            İnteraktif Devam Adımı · 20 Soruluk Şekilli Deneme
          </h3>
          <p className="mt-1.5 leading-relaxed text-slate-700">
            Bu fasiküldeki kısa değerlendirmeyi bitirdikten sonra{' '}
            <strong>RLGS Akademi → Denemeler → Ünite Denemeleri</strong> bölümündeki{' '}
            <strong>“Mevsimler ve İklim · Deneme-1 (20 Soru)”</strong> sınavını zaman
            tutarak çözebilir; yanlış yaptığın soruları otomatik olarak{' '}
            <strong>Yanlış Defteri</strong>’nde tekrar edebilirsin.
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 p-3.5 text-[11.5px]">
          <p className="font-bold text-slate-900">Sınav Öncesi Son 4 Hatırlatma</p>
          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700">
            <li>İki yarım kürede her zaman zıt mevsimler yaşanır.</li>
            <li>21 Mart ve 23 Eylül’de gölge boyu Ekvator’da öğle vakti sıfırdır.</li>
            <li>Rüzgâr yüksek basınçtan (soğuk) alçak basınca (sıcak) eser.</li>
            <li>İklim uzun yıllar (30–35 yıl) ortalamasıdır; hava olayı günlük ve tahminidir.</li>
          </ul>
        </div>
      </PageFrame>

      {/* SAYFA 8: Cevap Anahtarı ve Öz-Değerlendirme */}
      <PageFrame
        pageNumber={8}
        sectionLabel="Cevap Anahtarı ve Öz-Değerlendirme"
        title="Tüm Yanıtlar ve Öz-Değerlendirme Tablosu"
        accent={accent}
        inkSaver={inkSaver}
      >
        <section>
          <h3 className="font-display text-sm font-bold text-slate-900">
            Etkinlik ve Test Cevap Anahtarı
          </h3>
          <table className="mt-2 w-full border-collapse text-left text-[11.5px]">
            <tbody>
              {[
                ['s. 2 · Boşluk Doldurma', ANSWER_KEY_SUMMARY.fillBlanks],
                ['s. 2 · Mevsimler D/Y', ANSWER_KEY_SUMMARY.seasonsTF],
                ['s. 4 · İklim / Hava Olayı', ANSWER_KEY_SUMMARY.climateClassify],
                ['s. 4 · İklim D/Y', ANSWER_KEY_SUMMARY.climateTF],
                ['s. 5 · TEST-1 (6 Soru)', ANSWER_KEY_SUMMARY.test1],
                ['s. 6 · TEST-2 (6 Soru)', ANSWER_KEY_SUMMARY.test2],
                ['s. 7 · Değerlendirme (4 Soru)', ANSWER_KEY_SUMMARY.evalTest],
              ].map(([label, value]) => (
                <tr key={label} className="even:bg-slate-50/70">
                  <td className="w-48 border border-slate-300 px-3 py-2 font-bold text-slate-900">
                    {label}
                  </td>
                  <td className="border border-slate-300 px-3 py-2 font-mono text-[11px] text-slate-800">
                    {value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <h3 className="font-display text-sm font-bold text-slate-900">
            Öğrenci Öz-Değerlendirme Tablosu
          </h3>
          <table className="mt-2 w-full border-collapse text-left text-[11.5px]">
            <thead>
              <tr style={{ backgroundColor: headBg }}>
                <th className="border border-slate-300 px-3 py-2 font-bold">Bölüm</th>
                <th className="w-24 border border-slate-300 px-2 py-2 text-center font-bold">Doğru</th>
                <th className="w-24 border border-slate-300 px-2 py-2 text-center font-bold">Yanlış</th>
                <th className="border border-slate-300 px-3 py-2 font-bold">Tekrar Notum</th>
              </tr>
            </thead>
            <tbody>
              {['TEST-1 (6 soru)', 'TEST-2 (6 soru)', 'Değerlendirme (4 soru)'].map(
                (label) => (
                  <tr key={label}>
                    <td className="border border-slate-300 px-3 py-3 font-semibold">{label}</td>
                    <td className="border border-slate-300 px-2 py-3" />
                    <td className="border border-slate-300 px-2 py-3" />
                    <td className="border border-slate-300 px-3 py-3" />
                  </tr>
                )
              )}
            </tbody>
          </table>
        </section>
      </PageFrame>
    </div>
  );
}
