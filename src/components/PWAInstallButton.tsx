import { useState } from 'react';
import { Download, PlusSquare, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
  className?: string;
}

export default function PWAInstallButton({
  compact = false,
  className = '',
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  const showButton = isInstallable || isIOS;
  if (!showButton) {
    return (
      <div
        className={`flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300 ${className}`}
      >
        <Smartphone className="h-4 w-4 shrink-0 text-[#0F2D59] dark:text-amber-400" aria-hidden="true" />
        <span className="leading-snug">
          Telefonda tarayıcı menüsünden <strong>&ldquo;Ana Ekrana Ekle&rdquo;</strong> ile
          uygulama gibi kullanabilirsin.
        </span>
      </div>
    );
  }

  const handleClick = () => {
    if (isInstallable) {
      void install();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2D59] font-semibold text-white transition-colors hover:bg-[#193d73] dark:bg-amber-500 dark:text-[#0F2D59] dark:hover:bg-amber-400 ${
          compact ? 'h-9 px-3.5 text-xs' : 'h-10 px-4 text-xs sm:text-sm'
        } ${className}`}
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Telefona Kur (Uygulama)</span>
      </button>

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
          onClick={() => setShowIOSGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="ios-install-title"
                  className="font-display text-lg font-bold text-slate-900 dark:text-slate-100"
                >
                  Ana Ekrana Ekle
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  RLGS Akademi&apos;yi iPhone veya iPad&apos;de uygulama gibi açmak için:
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Kapat"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <ol className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-200">
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 font-mono text-xs font-bold text-amber-900 dark:bg-amber-900/40 dark:text-amber-300">
                  1
                </span>
                <span className="leading-snug">
                  Safari alt çubuğundaki{' '}
                  <Share className="inline h-4 w-4 text-[#0F2D59] dark:text-amber-400" aria-hidden="true" />{' '}
                  <strong>Paylaş</strong> simgesine dokun.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 font-mono text-xs font-bold text-amber-900 dark:bg-amber-900/40 dark:text-amber-300">
                  2
                </span>
                <span className="leading-snug">
                  Açılan menüden{' '}
                  <PlusSquare className="inline h-4 w-4 text-[#0F2D59] dark:text-amber-400" aria-hidden="true" />{' '}
                  <strong>Ana Ekrana Ekle</strong> seçeneğini bul.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 font-mono text-xs font-bold text-amber-900 dark:bg-amber-900/40 dark:text-amber-300">
                  3
                </span>
                <span className="leading-snug">
                  Sağ üstteki <strong>Ekle</strong> düğmesine dokunarak kurulumu tamamla.
                </span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 inline-flex h-10 w-full items-center justify-center rounded-xl bg-[#0F2D59] text-sm font-semibold text-white hover:bg-[#193d73] dark:bg-amber-500 dark:text-[#0F2D59]"
            >
              Anladım
            </button>
          </div>
        </div>
      )}
    </>
  );
}
