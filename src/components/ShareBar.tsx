import { useState } from 'react';
import { Check, Copy, Download, MessageCircle, Share2 } from 'lucide-react';

interface ShareBarProps {
  title: string;
  text: string;
  url: string;
  label?: string;
  compact?: boolean;
  onDownloadCard?: () => void | Promise<void>;
  downloadLabel?: string;
  downloading?: boolean;
  variant?: 'default' | 'inverted';
}

export default function ShareBar({
  title,
  text,
  url,
  label,
  compact = false,
  onDownloadCard,
  downloadLabel = 'Sonuç Kartı İndir (PNG)',
  downloading = false,
  variant = 'default',
}: ShareBarProps) {
  const [copied, setCopied] = useState(false);

  const sharePayload = `${text}\n${url}`;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(sharePayload)}`;
  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(sharePayload);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = sharePayload;
        textarea.setAttribute('readonly', 'true');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } catch {
        setCopied(false);
      }
    }
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({ title, text, url });
    } catch {
      // User cancelled share sheet
    }
  };

  const isInverted = variant === 'inverted';
  const sizeClass = compact ? 'h-9 px-3 text-xs' : 'h-10 px-3.5 text-xs sm:text-sm';
  const neutralBtnClass = isInverted
    ? 'border border-white/25 bg-white/10 text-white hover:bg-white/20'
    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700';

  return (
    <div className={compact ? 'space-y-2' : 'space-y-2.5'}>
      {label && (
        <p
          className={`text-xs font-semibold tracking-wide uppercase ${
            isInverted ? 'text-blue-100' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {label}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex ${sizeClass} items-center justify-center gap-1.5 rounded-lg bg-[#16A34A] font-semibold text-white transition-colors hover:bg-[#15803D]`}
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => void handleCopy()}
          className={`inline-flex ${sizeClass} items-center justify-center gap-1.5 rounded-lg font-semibold transition-colors ${neutralBtnClass}`}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
              <span>Kopyalandı!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Bağlantıyı Kopyala</span>
            </>
          )}
        </button>

        {canNativeShare && (
          <button
            type="button"
            onClick={() => void handleNativeShare()}
            className={`inline-flex ${sizeClass} items-center justify-center gap-1.5 rounded-lg font-semibold transition-colors ${neutralBtnClass}`}
          >
            <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Paylaş</span>
          </button>
        )}

        {onDownloadCard && (
          <button
            type="button"
            disabled={downloading}
            onClick={() => void onDownloadCard()}
            className={`inline-flex ${sizeClass} items-center justify-center gap-1.5 rounded-lg bg-amber-500 font-semibold text-[#0F2D59] transition-colors hover:bg-amber-400 disabled:opacity-60`}
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{downloading ? 'Hazırlanıyor...' : downloadLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
}
