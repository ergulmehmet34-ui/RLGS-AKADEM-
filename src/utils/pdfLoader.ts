import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url';

let workerConfigured = false;
let fallbackWorkerPromise: Promise<void> | null = null;

export function ensurePdfWorker() {
  if (!workerConfigured) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
    workerConfigured = true;
  }
}

async function enableMainThreadWorker(): Promise<void> {
  const g = globalThis as typeof globalThis & {
    pdfjsWorker?: { WorkerMessageHandler?: unknown };
  };
  if (g.pdfjsWorker?.WorkerMessageHandler) return;
  if (!fallbackWorkerPromise) {
    fallbackWorkerPromise = import('pdfjs-dist/legacy/build/pdf.worker.min.mjs')
      .then((mod) => {
        g.pdfjsWorker = mod;
      })
      .catch((err) => {
        fallbackWorkerPromise = null;
        throw err;
      });
  }
  await fallbackWorkerPromise;
}

const documentCache = new Map<string, Promise<PDFDocumentProxy>>();
const coverCache = new Map<string, string>();
const bytesCache = new Map<string, Promise<Uint8Array>>();

async function fetchPdfBytes(url: string): Promise<Uint8Array> {
  const existing = bytesCache.get(url);
  if (existing) return existing;

  const promise = (async () => {
    const response = await fetch(url, {
      credentials: 'same-origin',
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const buffer = await response.arrayBuffer();
    const bytes = new Uint8Array(buffer);

    if (bytes.length < 5) {
      throw new Error('PDF dosyası boş görünüyor.');
    }

    // Verify PDF magic header (%PDF-)
    const isPdf =
      bytes[0] === 0x25 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x44 &&
      bytes[3] === 0x46 &&
      bytes[4] === 0x2d;

    if (!isPdf) {
      throw new Error('Geçerli PDF verisi alınamadı.');
    }

    return bytes;
  })().catch((err) => {
    bytesCache.delete(url);
    throw err;
  });

  bytesCache.set(url, promise);
  return promise;
}

export function loadPdfDocument(url: string): Promise<PDFDocumentProxy> {
  ensurePdfWorker();
  const existing = documentCache.get(url);
  if (existing) return existing;

  const promise = (async () => {
    const bytes = await fetchPdfBytes(url);

    // First try using the Web Worker for smooth off-thread rendering
    try {
      const task = pdfjsLib.getDocument({
        data: bytes.slice(),
        useSystemFonts: true,
      });
      return await task.promise;
    } catch (workerErr) {
      console.warn('PDF worker fallback activated:', workerErr);
      // Fallback: run pdf.js worker handler on main thread via LoopbackPort
      await enableMainThreadWorker();
      const fallbackTask = pdfjsLib.getDocument({
        data: bytes.slice(),
        useSystemFonts: true,
      });
      return await fallbackTask.promise;
    }
  })().catch((err) => {
    documentCache.delete(url);
    throw err;
  });

  documentCache.set(url, promise);
  return promise;
}

export function clearPdfDocumentCache(url?: string) {
  if (url) {
    documentCache.delete(url);
    bytesCache.delete(url);
  } else {
    documentCache.clear();
    bytesCache.clear();
  }
}

export async function renderPdfPageToDataUrl(
  pdf: PDFDocumentProxy,
  pageNumber: number,
  targetWidthPx: number,
  mimeType: 'image/jpeg' | 'image/png' = 'image/jpeg',
  quality = 0.88
): Promise<{ dataUrl: string; width: number; height: number; aspectRatio: number }> {
  const safePage = Math.max(1, Math.min(pageNumber, pdf.numPages));
  const page = await pdf.getPage(safePage);
  const baseViewport = page.getViewport({ scale: 1 });
  const scale = targetWidthPx / baseViewport.width;
  const viewport = page.getViewport({ scale });

  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.floor(viewport.width));
  canvas.height = Math.max(1, Math.floor(viewport.height));

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) {
    throw new Error('Canvas context unavailable');
  }

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  await page.render({
    canvas,
    viewport,
  }).promise;

  const dataUrl = canvas.toDataURL(mimeType, quality);
  canvas.width = 0;
  canvas.height = 0;

  return {
    dataUrl,
    width: viewport.width,
    height: viewport.height,
    aspectRatio: baseViewport.height / baseViewport.width,
  };
}

export async function getCachedCoverThumbnail(
  url: string,
  targetWidth = 520
): Promise<string> {
  const key = `${url}@${targetWidth}`;
  const cached = coverCache.get(key);
  if (cached) return cached;

  const pdf = await loadPdfDocument(url);
  const rendered = await renderPdfPageToDataUrl(pdf, 1, targetWidth, 'image/jpeg', 0.84);
  coverCache.set(key, rendered.dataUrl);
  return rendered.dataUrl;
}
