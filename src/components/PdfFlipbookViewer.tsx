import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import {
  AlertCircle,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  LayoutGrid,
  Loader2,
  Maximize2,
  Minimize2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BookletItem, getActiveChapterLabel } from '../data/booklets';
import {
  clearPdfDocumentCache,
  loadPdfDocument,
  renderPdfPageToDataUrl,
} from '../utils/pdfLoader';

interface PdfFlipbookViewerProps {
  booklet: BookletItem;
}

interface SpreadPair {
  left: number | null;
  right: number | null;
}

interface FlipState {
  direction: 'forward' | 'backward';
  from: SpreadPair;
  to: SpreadPair;
  targetIndex: number;
  nonce: number;
}

const FLIP_DURATION_MS = 560;
const SINGLE_ANIM_MS = 320;
const MAX_CACHED_PAGES = 30;

function buildSpreadPairs(totalPages: number, twoPage: boolean): SpreadPair[] {
  if (totalPages <= 0) return [];
  if (!twoPage) {
    return Array.from({ length: totalPages }, (_, i) => ({
      left: null,
      right: i + 1,
    }));
  }

  const pairs: SpreadPair[] = [{ left: null, right: 1 }];
  for (let p = 2; p <= totalPages; p += 2) {
    pairs.push({
      left: p,
      right: p + 1 <= totalPages ? p + 1 : null,
    });
  }
  return pairs;
}

function findSpreadIndexForPage(page: number, spreads: SpreadPair[]): number {
  const safe = Math.max(1, page);
  const idx = spreads.findIndex((s) => s.left === safe || s.right === safe);
  return idx >= 0 ? idx : 0;
}

interface ThumbnailTileProps {
  pdf: PDFDocumentProxy;
  pageNumber: number;
  active: boolean;
  onSelect: (page: number) => void;
  thumbCacheRef: React.MutableRefObject<Map<number, string>>;
}

function ThumbnailTile({
  pdf,
  pageNumber,
  active,
  onSelect,
  thumbCacheRef,
}: ThumbnailTileProps) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const [src, setSrc] = useState<string | null>(() => thumbCacheRef.current.get(pageNumber) ?? null);
  const [visible, setVisible] = useState<boolean>(active || pageNumber <= 8);

  useEffect(() => {
    if (visible || src) return;
    const el = btnRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '180px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible, src]);

  useEffect(() => {
    if (!visible || src) return;
    let cancelled = false;
    renderPdfPageToDataUrl(pdf, pageNumber, 150, 'image/jpeg', 0.72)
      .then((res) => {
        if (cancelled) return;
        thumbCacheRef.current.set(pageNumber, res.dataUrl);
        setSrc(res.dataUrl);
      })
      .catch(() => {
        // Silently ignore thumbnail error
      });
    return () => {
      cancelled = true;
    };
  }, [pdf, pageNumber, visible, src, thumbCacheRef]);

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={() => onSelect(pageNumber)}
      className={`group flex shrink-0 flex-col items-center gap-1 rounded-lg p-1.5 transition-colors ${
        active
          ? 'bg-amber-500/20 ring-2 ring-amber-500 dark:bg-amber-500/15'
          : 'hover:bg-slate-200/70 dark:hover:bg-slate-800'
      }`}
    >
      <div className="relative h-20 w-[56px] overflow-hidden rounded border border-slate-200 bg-white shadow-xs dark:border-slate-700">
        {src ? (
          <img
            src={src}
            alt={`Sayfa ${pageNumber}`}
            className="h-full w-full object-cover object-top"
            draggable={false}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-slate-100 text-[10px] font-medium text-slate-400 dark:bg-slate-800">
            {pageNumber}
          </div>
        )}
      </div>
      <span
        className={`text-[11px] font-medium tabular-nums ${
          active
            ? 'font-semibold text-amber-700 dark:text-amber-400'
            : 'text-slate-500 dark:text-slate-400'
        }`}
      >
        {pageNumber}
      </span>
    </button>
  );
}

interface PageSurfaceProps {
  pageNumber: number | null;
  src?: string;
  side: 'left' | 'right' | 'single';
  loading?: boolean;
}

function PageSurface({ pageNumber, src, side, loading }: PageSurfaceProps) {
  if (pageNumber === null) {
    return <div className="h-full w-full bg-transparent" aria-hidden="true" />;
  }

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-white select-none ${
        side === 'left'
          ? 'rounded-l-sm shadow-[inset_-18px_0_24px_-18px_rgba(15,23,42,0.28)]'
          : side === 'right'
            ? 'rounded-r-sm shadow-[inset_18px_0_24px_-18px_rgba(15,23,42,0.26)]'
            : 'rounded-sm shadow-md'
      }`}
    >
      {src ? (
        <img
          src={src}
          alt={`Sayfa ${pageNumber}`}
          className="h-full w-full object-contain bg-white"
          draggable={false}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-50 text-slate-400">
          <Loader2
            className={`h-6 w-6 ${loading !== false ? 'animate-spin text-slate-400' : ''}`}
            aria-hidden="true"
          />
          <span className="text-xs font-medium tabular-nums text-slate-500">
            Sayfa {pageNumber} yükleniyor…
          </span>
        </div>
      )}

      {/* Subtle spine crease lighting */}
      {side === 'left' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-slate-900/18 via-slate-900/5 to-transparent"
        />
      )}
      {side === 'right' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-slate-900/18 via-slate-900/5 to-transparent"
        />
      )}
    </div>
  );
}

export default function PdfFlipbookViewer({ booklet }: PdfFlipbookViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const flipTimerRef = useRef<number | null>(null);
  const flipNonceRef = useRef(0);
  const renderInFlightRef = useRef<Map<number, Promise<string>>>(new Map());
  const pageCacheRef = useRef<Map<number, string>>(new Map());
  const thumbCacheRef = useRef<Map<number, string>>(new Map());
  const touchStartXRef = useRef<number | null>(null);

  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [totalPages, setTotalPages] = useState<number>(booklet.pageCount);
  const [aspectRatio, setAspectRatio] = useState<number>(1.414); // A4 height / width
  const [loadingDoc, setLoadingDoc] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState<number>(0);

  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 900 : true
  );
  const [userSpreadMode, setUserSpreadMode] = useState<'auto' | 'spread' | 'single'>('auto');
  const twoPageMode =
    userSpreadMode === 'auto' ? isDesktop : userSpreadMode === 'spread';

  const [spreadIndex, setSpreadIndex] = useState<number>(0);
  const [flipState, setFlipState] = useState<FlipState | null>(null);
  const [singleAnim, setSingleAnim] = useState<'next' | 'prev' | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [showThumbnails, setShowThumbnails] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [pageInput, setPageInput] = useState<string>('1');
  const [renderedVersion, setRenderedVersion] = useState<number>(0);
  const [stageWidth, setStageWidth] = useState<number>(920);

  // Track responsive breakpoint
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const handle = () => setIsDesktop(mq.matches);
    handle();
    mq.addEventListener('change', handle);
    return () => mq.removeEventListener('change', handle);
  }, []);

  // Measure available stage width for sharp rendering & sizing
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0) setStageWidth(rect.width);
    };
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isFullscreen, showThumbnails]);

  // Listen to native fullscreen exit
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Lock body scroll in CSS fullscreen mode
  useEffect(() => {
    if (!isFullscreen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isFullscreen]);

  // Clear caches when switching booklets
  useEffect(() => {
    let cancelled = false;
    if (flipTimerRef.current) {
      window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = null;
    }

    pageCacheRef.current = new Map();
    thumbCacheRef.current = new Map();
    renderInFlightRef.current = new Map();
    setFlipState(null);
    setSingleAnim(null);
    setSpreadIndex(0);
    setZoom(1);
    setPageInput('1');
    setLoadingDoc(true);
    setLoadError(null);
    setPdf(null);
    setRenderedVersion((v) => v + 1);

    loadPdfDocument(booklet.pdfUrl)
      .then(async (doc) => {
        if (cancelled) return;
        setPdf(doc);
        setTotalPages(doc.numPages);
        try {
          const p1 = await doc.getPage(1);
          const vp = p1.getViewport({ scale: 1 });
          if (!cancelled && vp.width > 0) {
            setAspectRatio(vp.height / vp.width);
          }
        } catch {
          // Keep default A4 ratio
        }
        if (!cancelled) setLoadingDoc(false);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error('PDF load failed:', err);
        const detail =
          err instanceof Error && err.message ? ` (${err.message})` : '';
        setLoadError(
          `Kitapçık tarayıcıda açılamadı${detail}. Tekrar deneyebilir veya PDF olarak indirip inceleyebilirsin.`
        );
        setLoadingDoc(false);
      });

    return () => {
      cancelled = true;
    };
  }, [booklet.pdfUrl, reloadKey]);

  const spreads = useMemo(
    () => buildSpreadPairs(totalPages, twoPageMode),
    [totalPages, twoPageMode]
  );

  // Keep spread index valid if layout switches single <-> double
  const prevTwoPageRef = useRef<boolean>(twoPageMode);
  const currentSpread = spreads[Math.min(spreadIndex, Math.max(0, spreads.length - 1))] ?? {
    left: null,
    right: 1,
  };
  const primaryPage = currentSpread.left ?? currentSpread.right ?? 1;

  useEffect(() => {
    if (prevTwoPageRef.current !== twoPageMode && spreads.length > 0) {
      prevTwoPageRef.current = twoPageMode;
      setFlipState(null);
      setSpreadIndex((prevIdx) => {
        const prevSpreads = buildSpreadPairs(totalPages, !twoPageMode);
        const prevSpread = prevSpreads[Math.min(prevIdx, Math.max(0, prevSpreads.length - 1))];
        const anchorPage = prevSpread?.left ?? prevSpread?.right ?? 1;
        return findSpreadIndexForPage(anchorPage, spreads);
      });
    }
  }, [twoPageMode, spreads, totalPages]);

  // Sync page input field with current spread
  useEffect(() => {
    setPageInput(String(primaryPage));
  }, [primaryPage]);

  // High-quality lazy page renderer with LRU eviction
  const ensurePageRendered = useCallback(
    async (pageNumber: number | null): Promise<string | null> => {
      if (!pdf || pageNumber === null) return null;
      if (pageNumber < 1 || pageNumber > pdf.numPages) return null;

      const cache = pageCacheRef.current;
      const existing = cache.get(pageNumber);
      if (existing) {
        // Refresh LRU order
        cache.delete(pageNumber);
        cache.set(pageNumber, existing);
        return existing;
      }

      const inFlight = renderInFlightRef.current.get(pageNumber);
      if (inFlight) return inFlight;

      const dpr = Math.min(2, Math.max(1.25, window.devicePixelRatio || 1));
      const baseTarget = twoPageMode ? 680 : 880;
      const renderWidth = Math.round(Math.min(1320, baseTarget * dpr * (zoom > 1.2 ? 1.25 : 1)));

      const promise = renderPdfPageToDataUrl(pdf, pageNumber, renderWidth, 'image/jpeg', 0.88)
        .then((res) => {
          renderInFlightRef.current.delete(pageNumber);
          cache.set(pageNumber, res.dataUrl);
          if (cache.size > MAX_CACHED_PAGES) {
            const oldestKey = cache.keys().next().value;
            if (typeof oldestKey === 'number') {
              cache.delete(oldestKey);
            }
          }
          setRenderedVersion((v) => v + 1);
          return res.dataUrl;
        })
        .catch(() => {
          renderInFlightRef.current.delete(pageNumber);
          return '';
        });

      renderInFlightRef.current.set(pageNumber, promise);
      return promise;
    },
    [pdf, twoPageMode, zoom]
  );

  // Render active spread + preload adjacent spreads smoothly
  useEffect(() => {
    if (!pdf || spreads.length === 0) return;

    const toRender: number[] = [];
    const pushSpread = (idx: number) => {
      const s = spreads[idx];
      if (!s) return;
      if (s.left) toRender.push(s.left);
      if (s.right) toRender.push(s.right);
    };

    pushSpread(spreadIndex);
    pushSpread(spreadIndex + 1);
    pushSpread(spreadIndex - 1);
    pushSpread(spreadIndex + 2);

    const unique = Array.from(new Set(toRender));
    unique.forEach((p, idx) => {
      if (idx < 2) {
        void ensurePageRendered(p);
      } else {
        window.setTimeout(() => {
          void ensurePageRendered(p);
        }, idx * 45);
      }
    });
  }, [pdf, spreads, spreadIndex, ensurePageRendered]);

  const canGoPrev = spreadIndex > 0;
  const canGoNext = spreadIndex < spreads.length - 1;

  const commitTransition = useCallback(
    (targetIdx: number) => {
      if (!spreads.length) return;
      const clamped = Math.max(0, Math.min(targetIdx, spreads.length - 1));
      if (clamped === spreadIndex || flipState) return;

      const direction: 'forward' | 'backward' = clamped > spreadIndex ? 'forward' : 'backward';
      const fromSpread = spreads[spreadIndex];
      const toSpread = spreads[clamped];

      // Pre-kick render for destination spread
      if (toSpread.left) void ensurePageRendered(toSpread.left);
      if (toSpread.right) void ensurePageRendered(toSpread.right);

      if (flipTimerRef.current) {
        window.clearTimeout(flipTimerRef.current);
      }

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced) {
        setSpreadIndex(clamped);
        return;
      }

      if (!twoPageMode) {
        setSpreadIndex(clamped);
        setSingleAnim(direction === 'forward' ? 'next' : 'prev');
        flipTimerRef.current = window.setTimeout(() => {
          setSingleAnim(null);
          flipTimerRef.current = null;
        }, SINGLE_ANIM_MS);
        return;
      }

      flipNonceRef.current += 1;
      setFlipState({
        direction,
        from: fromSpread,
        to: toSpread,
        targetIndex: clamped,
        nonce: flipNonceRef.current,
      });

      flipTimerRef.current = window.setTimeout(() => {
        setSpreadIndex(clamped);
        setFlipState(null);
        flipTimerRef.current = null;
      }, FLIP_DURATION_MS);
    },
    [spreads, spreadIndex, flipState, twoPageMode, ensurePageRendered]
  );

  const goPrev = useCallback(() => {
    if (canGoPrev) commitTransition(spreadIndex - 1);
  }, [canGoPrev, commitTransition, spreadIndex]);

  const goNext = useCallback(() => {
    if (canGoNext) commitTransition(spreadIndex + 1);
  }, [canGoNext, commitTransition, spreadIndex]);

  const jumpToPage = useCallback(
    (page: number) => {
      const safe = Math.max(1, Math.min(page, totalPages));
      const targetIdx = findSpreadIndexForPage(safe, spreads);
      if (targetIdx === spreadIndex) {
        setPageInput(String(safe));
        return;
      }
      // For large jumps (> 2 spreads away), snap smoothly to avoid disorienting long wait
      if (Math.abs(targetIdx - spreadIndex) <= 1) {
        commitTransition(targetIdx);
      } else {
        if (flipTimerRef.current) {
          window.clearTimeout(flipTimerRef.current);
          flipTimerRef.current = null;
        }
        setFlipState(null);
        setSpreadIndex(targetIdx);
      }
    },
    [totalPages, spreads, spreadIndex, commitTransition]
  );

  const toggleFullscreen = useCallback(() => {
    if (isFullscreen) {
      setIsFullscreen(false);
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }
    } else {
      setIsFullscreen(true);
      containerRef.current?.requestFullscreen?.().catch(() => {
        // Iframe may block native fullscreen API; CSS fixed overlay still works cleanly
      });
    }
  }, [isFullscreen]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        jumpToPage(1);
      } else if (e.key === 'End') {
        e.preventDefault();
        jumpToPage(totalPages);
      } else if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, jumpToPage, totalPages, isFullscreen]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    };
  }, []);

  // Touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    if (zoom > 1.05) return;
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (zoom > 1.05 || touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX !== 'number') return;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) < 48) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  const handlePageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(pageInput, 10);
    if (!Number.isNaN(parsed)) {
      jumpToPage(parsed);
    } else {
      setPageInput(String(primaryPage));
    }
  };

  // Compute physical dimensions for crisp book stage
  const pageWidthPx = useMemo(() => {
    const horizontalPad = isFullscreen ? 120 : 88;
    const availW = Math.max(260, stageWidth - horizontalPad);
    const maxBookH = isFullscreen ? Math.max(460, window.innerHeight - 220) : 640;
    const maxPageWByH = maxBookH / aspectRatio;
    const maxPageWByW = twoPageMode ? availW / 2 : availW;
    return Math.round(Math.min(twoPageMode ? 480 : 620, maxPageWByH, maxPageWByW));
  }, [stageWidth, aspectRatio, twoPageMode, isFullscreen]);

  const pageHeightPx = Math.round(pageWidthPx * aspectRatio);

  // Determine what to display on static base layers during/outside flip animation
  const getCachedSrc = (page: number | null): string | undefined => {
    if (page === null) return undefined;
    // Reference renderedVersion to trigger updates when new page finishes rendering
    void renderedVersion;
    return pageCacheRef.current.get(page) || undefined;
  };

  const activeSpread = flipState
    ? flipState.direction === 'forward'
      ? { left: flipState.from.left, right: flipState.to.right }
      : { left: flipState.to.left, right: flipState.from.right }
    : currentSpread;

  // Book horizontal shift so solo cover / solo back cover sits perfectly centered
  const effectiveSpreadForCenter = flipState ? flipState.to : currentSpread;
  const bookTranslateX = !twoPageMode
    ? '0%'
    : effectiveSpreadForCenter.left === null
      ? '-25%'
      : effectiveSpreadForCenter.right === null
        ? '25%'
        : '0%';

  // Thickness illusion on edges
  const leftStackPx =
    twoPageMode && activeSpread.left !== null
      ? Math.min(10, Math.max(2, Math.round(((activeSpread.left - 1) / Math.max(1, totalPages)) * 10)))
      : 0;
  const rightStackPx =
    twoPageMode && activeSpread.right !== null
      ? Math.min(
          10,
          Math.max(2, Math.round(((totalPages - activeSpread.right) / Math.max(1, totalPages)) * 10))
        )
      : 0;

  const spreadLabel =
    twoPageMode && currentSpread.left && currentSpread.right
      ? `${currentSpread.left}–${currentSpread.right} / ${totalPages}`
      : `${primaryPage} / ${totalPages}`;

  const activeChapter = getActiveChapterLabel(booklet, primaryPage);

  return (
    <div
      ref={containerRef}
      className={`flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none border-0' : ''
      }`}
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/90 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/95">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className={`${booklet.accentTextLight} ${booklet.accentTextDark} font-semibold`}>
              {booklet.subjectLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{booklet.unitLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{activeChapter}</span>
          </div>
          <h2 className="truncate text-sm font-bold text-slate-900 sm:text-base dark:text-slate-100">
            {booklet.title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Spread vs Single toggle */}
          <button
            type="button"
            onClick={() => setUserSpreadMode(twoPageMode ? 'single' : 'spread')}
            title={twoPageMode ? 'Tek sayfa görünümüne geç' : 'Çift sayfa (kitap) görünümüne geç'}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {twoPageMode ? (
              <>
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Tek Sayfa</span>
              </>
            ) : (
              <>
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Çift Sayfa</span>
              </>
            )}
          </button>

          {/* Thumbnail strip toggle */}
          <button
            type="button"
            onClick={() => setShowThumbnails((prev) => !prev)}
            title="Sayfa önizlemelerini göster/gizle"
            aria-pressed={showThumbnails}
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-colors ${
              showThumbnails
                ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-500/60 dark:bg-amber-950/40 dark:text-amber-300'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Sayfalar</span>
          </button>

          {/* Zoom controls */}
          <div className="hidden items-center rounded-lg border border-slate-200 bg-white sm:inline-flex dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.15).toFixed(2))))}
              aria-label="Küçült"
              className="inline-flex h-9 w-8 items-center justify-center rounded-l-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="w-11 text-center text-[11px] font-semibold tabular-nums text-slate-700 dark:text-slate-200">
              %{Math.round(zoom * 100)}
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.9, Number((z + 0.15).toFixed(2))))}
              aria-label="Büyüt"
              className="inline-flex h-9 w-8 items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            {zoom !== 1 && (
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Yakınlaştırmayı sıfırla"
                title="Sıfırla"
                className="inline-flex h-9 w-7 items-center justify-center rounded-r-lg border-l border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-700"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Fullscreen toggle */}
          <button
            type="button"
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran oku'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {/* Direct Download */}
          <a
            href={booklet.pdfUrl}
            download={booklet.downloadName}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#163a70] dark:bg-amber-500 dark:text-[#0F2D59] dark:hover:bg-amber-400"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">PDF İndir</span>
          </a>
        </div>
      </div>

      {/* Quick Chapter Strip */}
      <div className="flipbook-scroll flex items-center gap-1 overflow-x-auto border-b border-slate-200/80 bg-white px-4 py-2 dark:border-slate-800 dark:bg-slate-900">
        {booklet.chapters.map((chapter) => {
          const isCurrent = activeChapter === chapter.label;
          return (
            <button
              key={chapter.label}
              type="button"
              onClick={() => jumpToPage(chapter.page)}
              className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                isCurrent
                  ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-[#0F2D59] dark:font-semibold'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
              }`}
            >
              {chapter.label}
              <span className="ml-1.5 opacity-60 tabular-nums">s.{chapter.page}</span>
            </button>
          );
        })}
      </div>

      {/* Flipbook Stage */}
      <div
        ref={stageRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`flipbook-scroll relative flex flex-1 items-center justify-center overflow-auto bg-[radial-gradient(circle_at_top,_#e2e8f0_0%,_#cbd5e1_100%)] px-3 py-6 dark:bg-[radial-gradient(circle_at_top,_#1e293b_0%,_#090e1a_100%)] ${
          isFullscreen ? 'min-h-0' : 'min-h-[460px] sm:min-h-[540px]'
        }`}
      >
        {loadingDoc && (
          <div className="flex flex-col items-center gap-3 rounded-xl bg-white/90 px-8 py-7 text-center shadow-lg dark:bg-slate-900/90">
            <Loader2 className="h-7 w-7 animate-spin text-[#0F2D59] dark:text-amber-400" />
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Kitapçık hazırlanıyor…
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {booklet.pageCount} sayfalık PDF ilk görünüm için yükleniyor.
              </p>
            </div>
          </div>
        )}

        {!loadingDoc && loadError && (
          <div className="flex max-w-md flex-col items-center gap-3 rounded-xl bg-white p-7 text-center shadow-lg dark:bg-slate-900">
            <AlertCircle className="h-8 w-8 text-amber-600 dark:text-amber-400" />
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{loadError}</p>
            <div className="mt-1 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  clearPdfDocumentCache(booklet.pdfUrl);
                  setReloadKey((k) => k + 1);
                }}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Tekrar Dene</span>
              </button>
              <a
                href={booklet.pdfUrl}
                download={booklet.downloadName}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0F2D59] px-4 text-sm font-semibold text-white hover:bg-[#163a70] dark:bg-amber-500 dark:text-[#0F2D59]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>PDF Olarak İndir</span>
              </a>
            </div>
          </div>
        )}

        {!loadingDoc && !loadError && pdf && (
          <>
            {/* Floating Prev Arrow */}
            <button
              type="button"
              onClick={goPrev}
              disabled={!canGoPrev || Boolean(flipState)}
              aria-label="Önceki sayfa"
              className="sticky left-1 z-20 mr-1 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/60 bg-white/90 text-slate-800 shadow-md backdrop-blur-xs transition-all hover:scale-105 hover:bg-white disabled:pointer-events-none disabled:opacity-30 sm:flex dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Centered Book Wrapper with Zoom */}
            <div
              className="flex flex-1 items-center justify-center py-2"
              style={{
                minWidth:
                  zoom > 1
                    ? `${Math.round((twoPageMode ? pageWidthPx * 2 : pageWidthPx) * zoom)}px`
                    : undefined,
              }}
            >
              <div
                className="flipbook-stage relative transition-transform duration-500 ease-out"
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: 'center center',
                }}
              >
                <div
                  className="relative flex transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  style={{
                    width: `${twoPageMode ? pageWidthPx * 2 : pageWidthPx}px`,
                    height: `${pageHeightPx}px`,
                    transform: `translateX(${bookTranslateX})`,
                  }}
                >
                  {/* Soft ambient book drop shadow */}
                  {twoPageMode ? (
                    <>
                      {activeSpread.left !== null && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-l-sm shadow-[0_22px_45px_-14px_rgba(15,23,42,0.45)]"
                          style={{ width: `${pageWidthPx}px` }}
                        />
                      )}
                      {activeSpread.right !== null && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1 right-0 bottom-1 rounded-r-sm shadow-[0_22px_45px_-14px_rgba(15,23,42,0.45)]"
                          style={{ width: `${pageWidthPx}px` }}
                        />
                      )}
                    </>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-sm shadow-[0_22px_45px_-14px_rgba(15,23,42,0.45)]"
                    />
                  )}

                  {/* Left stacked paper edge illusion */}
                  {leftStackPx > 0 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[2px] bottom-[2px] rounded-l-xs bg-[repeating-linear-gradient(90deg,#f1f5f9_0px,#f1f5f9_1px,#cbd5e1_1px,#cbd5e1_2px)] shadow-sm"
                      style={{
                        width: `${leftStackPx}px`,
                        left: `-${leftStackPx}px`,
                      }}
                    />
                  )}

                  {/* Right stacked paper edge illusion */}
                  {rightStackPx > 0 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[2px] bottom-[2px] rounded-r-xs bg-[repeating-linear-gradient(90deg,#cbd5e1_0px,#cbd5e1_1px,#f1f5f9_1px,#f1f5f9_2px)] shadow-sm"
                      style={{
                        width: `${rightStackPx}px`,
                        right: `-${rightStackPx}px`,
                      }}
                    />
                  )}

                  {/* Base Pages */}
                  {twoPageMode ? (
                    <>
                      <div
                        className={`relative h-full shrink-0 ${
                          activeSpread.left !== null && zoom <= 1.05 && canGoPrev
                            ? 'cursor-pointer'
                            : ''
                        }`}
                        style={{ width: `${pageWidthPx}px` }}
                        onClick={() => {
                          if (zoom <= 1.05 && canGoPrev) goPrev();
                        }}
                      >
                        <PageSurface
                          pageNumber={activeSpread.left}
                          src={getCachedSrc(activeSpread.left)}
                          side="left"
                        />
                        {flipState?.direction === 'backward' && (
                          <div
                            aria-hidden="true"
                            className="flipbook-shadow-anim pointer-events-none absolute inset-0 bg-gradient-to-l from-slate-950/35 to-transparent"
                          />
                        )}
                      </div>

                      <div
                        className={`relative h-full shrink-0 ${
                          activeSpread.right !== null && zoom <= 1.05 && canGoNext
                            ? 'cursor-pointer'
                            : ''
                        }`}
                        style={{ width: `${pageWidthPx}px` }}
                        onClick={() => {
                          if (zoom <= 1.05 && canGoNext) goNext();
                        }}
                      >
                        <PageSurface
                          pageNumber={activeSpread.right}
                          src={getCachedSrc(activeSpread.right)}
                          side="right"
                        />
                        {flipState?.direction === 'forward' && (
                          <div
                            aria-hidden="true"
                            className="flipbook-shadow-anim pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/35 to-transparent"
                          />
                        )}
                      </div>

                      {/* Animated Center Spine Seam */}
                      {activeSpread.left !== null && activeSpread.right !== null && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-[2px] -translate-x-1/2 bg-slate-900/20"
                        />
                      )}

                      {/* 3D Flipping Leaf */}
                      {flipState && (
                        <div
                          key={flipState.nonce}
                          className={`flipbook-leaf pointer-events-none absolute top-0 z-30 h-full ${
                            flipState.direction === 'forward'
                              ? 'left-1/2 flipbook-anim-forward'
                              : 'left-0 flipbook-anim-backward'
                          }`}
                          style={{ width: `${pageWidthPx}px` }}
                        >
                          {/* Front face */}
                          <div className="flipbook-face absolute inset-0 overflow-hidden bg-white shadow-xl">
                            <PageSurface
                              pageNumber={
                                flipState.direction === 'forward'
                                  ? flipState.from.right
                                  : flipState.from.left
                              }
                              src={getCachedSrc(
                                flipState.direction === 'forward'
                                  ? flipState.from.right
                                  : flipState.from.left
                              )}
                              side={flipState.direction === 'forward' ? 'right' : 'left'}
                            />
                            <div
                              aria-hidden="true"
                              className={`pointer-events-none absolute inset-0 ${
                                flipState.direction === 'forward'
                                  ? 'bg-gradient-to-l from-slate-900/18 via-transparent to-transparent'
                                  : 'bg-gradient-to-r from-slate-900/18 via-transparent to-transparent'
                              }`}
                            />
                          </div>

                          {/* Back face */}
                          <div className="flipbook-face flipbook-face-back absolute inset-0 overflow-hidden bg-white shadow-xl">
                            <PageSurface
                              pageNumber={
                                flipState.direction === 'forward'
                                  ? flipState.to.left
                                  : flipState.to.right
                              }
                              src={getCachedSrc(
                                flipState.direction === 'forward'
                                  ? flipState.to.left
                                  : flipState.to.right
                              )}
                              side={flipState.direction === 'forward' ? 'left' : 'right'}
                            />
                            <div
                              aria-hidden="true"
                              className={`pointer-events-none absolute inset-0 ${
                                flipState.direction === 'forward'
                                  ? 'bg-gradient-to-r from-slate-900/18 via-transparent to-transparent'
                                  : 'bg-gradient-to-l from-slate-900/18 via-transparent to-transparent'
                              }`}
                            />
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div
                      key={singleAnim ? `anim-${primaryPage}-${singleAnim}` : `static-${primaryPage}`}
                      className={`relative h-full w-full ${
                        singleAnim === 'next'
                          ? 'flipbook-anim-single-next'
                          : singleAnim === 'prev'
                            ? 'flipbook-anim-single-prev'
                            : ''
                      }`}
                    >
                      <PageSurface
                        pageNumber={currentSpread.right}
                        src={getCachedSrc(currentSpread.right)}
                        side="single"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Floating Next Arrow */}
            <button
              type="button"
              onClick={goNext}
              disabled={!canGoNext || Boolean(flipState)}
              aria-label="Sonraki sayfa"
              className="sticky right-1 z-20 ml-1 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/60 bg-white/90 text-slate-800 shadow-md backdrop-blur-xs transition-all hover:scale-105 hover:bg-white disabled:pointer-events-none disabled:opacity-30 sm:flex dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Expandable Thumbnail Strip */}
      {showThumbnails && pdf && (
        <div className="flipbook-scroll flex items-start gap-2 overflow-x-auto border-t border-slate-200 bg-slate-100 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/90">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
            const isActive =
              currentSpread.left === pageNum || currentSpread.right === pageNum;
            return (
              <ThumbnailTile
                key={pageNum}
                pdf={pdf}
                pageNumber={pageNum}
                active={isActive}
                onSelect={jumpToPage}
                thumbCacheRef={thumbCacheRef}
              />
            );
          })}
        </div>
      )}

      {/* Bottom Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            disabled={!canGoPrev || Boolean(flipState) || loadingDoc}
            className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Önceki</span>
          </button>

          <button
            type="button"
            onClick={goNext}
            disabled={!canGoNext || Boolean(flipState) || loadingDoc}
            className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <span>Sonraki</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Range Slider */}
        <div className="order-3 flex w-full items-center gap-3 sm:order-2 sm:w-auto sm:flex-1 sm:px-4">
          <input
            type="range"
            min={1}
            max={totalPages}
            value={primaryPage}
            onChange={(e) => jumpToPage(Number(e.target.value))}
            disabled={loadingDoc}
            aria-label="Sayfa seçici"
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-amber-500 dark:bg-slate-700"
          />
        </div>

        {/* Page Number Jump */}
        <div className="order-2 flex items-center gap-2 sm:order-3">
          <form onSubmit={handlePageSubmit} className="flex items-center gap-1.5">
            <label htmlFor="flipbook-page-input" className="text-xs text-slate-500 dark:text-slate-400">
              Sayfa
            </label>
            <input
              id="flipbook-page-input"
              type="text"
              inputMode="numeric"
              value={pageInput}
              onChange={(e) => setPageInput(e.target.value.replace(/[^\d]/g, ''))}
              onBlur={handlePageSubmit}
              className="h-8 w-12 rounded-md border border-slate-300 bg-white text-center text-xs font-semibold tabular-nums text-slate-900 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </form>
          <span className="text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
            ({spreadLabel})
          </span>
        </div>
      </div>
    </div>
  );
}
