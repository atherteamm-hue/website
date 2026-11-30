import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.js?url';
import { Download, X, ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

interface PdfViewerModalProps {
  url: string;
  title: string;
  onClose: () => void;
}

const ZOOM_STEPS = [0.75, 1, 1.25, 1.5, 2];

export function PdfViewerModal({ url, title, onClose }: PdfViewerModalProps) {
  const [pdf, setPdf] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageCount, setPageCount] = useState(0);
  const [zoomIndex, setZoomIndex] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const renderTaskRef = useRef<{ cancel: () => void } | null>(null);
  const documentRef = useRef<pdfjsLib.PDFDocumentProxy | null>(null);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    setPdf(null);

    pdfjsLib.getDocument({ url }).promise
      .then((doc) => {
        if (cancelled) {
          void doc.destroy();
          return;
        }
        documentRef.current = doc;
        setPdf(doc);
        setPageCount(doc.numPages);
      })
      .catch((cause: unknown) => {
        if (!cancelled) {
          setError(
            cause instanceof Error
              ? cause.message
              : 'Could not load this PDF. You can still download it below.'
          );
        }
      });

    return () => {
      cancelled = true;
      renderTaskRef.current?.cancel();
      const doc = documentRef.current;
      documentRef.current = null;
      if (doc) void doc.destroy();
    };
  }, [url]);

  useEffect(() => {
    if (!pdf || !canvasRef.current) return;
    let cancelled = false;

    pdf.getPage(pageNumber)
      .then((page) => {
        if (cancelled || !canvasRef.current) return;
        const canvas = canvasRef.current;
        const baseViewport = page.getViewport({ scale: 1 });
        const availableWidth = (viewportRef.current?.clientWidth ?? 800) - 48;
        const fitScale = Math.min(2, Math.max(0.3, availableWidth / baseViewport.width));
        const viewport = page.getViewport({ scale: fitScale * ZOOM_STEPS[zoomIndex] });

        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const context = canvas.getContext('2d');
        if (!context) return;

        const renderTask = page.render({ canvasContext: context, viewport });
        renderTaskRef.current = renderTask;
        void renderTask.promise.catch((cause: unknown) => {
          if (!cancelled && !(cause instanceof Error && cause.name === 'RenderingCancelledException')) {
            setError('This page could not be rendered.');
          }
        });
      })
      .catch(() => {
        if (!cancelled) setError('This page could not be loaded.');
      });

    return () => {
      cancelled = true;
      renderTaskRef.current?.cancel();
      renderTaskRef.current = null;
    };
  }, [pdf, pageNumber, zoomIndex]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') setPageNumber((n) => Math.min(n + 1, pageCount || n));
      if (event.key === 'ArrowLeft') setPageNumber((n) => Math.max(n - 1, 1));
    };
    window.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, pageCount]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-2 sm:p-6 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdf-viewer-title"
        className="w-full h-full max-w-5xl max-h-[95vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-neutral-200 shrink-0">
          <div className="min-w-0">
            <h2 id="pdf-viewer-title" className="truncate text-sm sm:text-base font-bold text-black">
              {title}
            </h2>
            <p className="text-[11px] text-neutral-500 font-mono" role="status" aria-live="polite">
              {pageCount ? `Page ${pageNumber} of ${pageCount}` : 'Loading…'}
            </p>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              aria-label="Previous page"
              disabled={pageNumber <= 1}
              onClick={() => setPageNumber((n) => Math.max(n - 1, 1))}
              className="p-2 rounded-full hover:bg-neutral-100 disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next page"
              disabled={pageCount === 0 || pageNumber >= pageCount}
              onClick={() => setPageNumber((n) => Math.min(n + 1, pageCount))}
              className="p-2 rounded-full hover:bg-neutral-100 disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <ChevronRight size={18} />
            </button>
            <button
              type="button"
              aria-label="Zoom out"
              disabled={zoomIndex === 0}
              onClick={() => setZoomIndex((i) => Math.max(i - 1, 0))}
              className="p-2 rounded-full hover:bg-neutral-100 disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <Minus size={16} />
            </button>
            <button
              type="button"
              aria-label="Zoom in"
              disabled={zoomIndex === ZOOM_STEPS.length - 1}
              onClick={() => setZoomIndex((i) => Math.min(i + 1, ZOOM_STEPS.length - 1))}
              className="p-2 rounded-full hover:bg-neutral-100 disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <Plus size={16} />
            </button>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-neutral-300 text-xs font-bold hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <Download size={14} aria-hidden="true" />
              <span className="hidden sm:inline">Download</span>
            </a>
            <button
              type="button"
              aria-label="Close PDF viewer"
              autoFocus
              onClick={onClose}
              className="p-2 rounded-full hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div
          ref={viewportRef}
          className="flex-1 overflow-auto bg-neutral-100 p-4 sm:p-6 flex justify-center items-start"
        >
          {error ? (
            <div role="alert" className="max-w-lg mt-10 text-center text-sm text-neutral-700 bg-white border border-neutral-200 rounded-xl p-6">
              <p className="font-bold mb-2 text-black">Inline preview unavailable</p>
              <p className="mb-4">
                Library files are hosted on GitHub releases, which block cross-origin
                previews. {error}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={`https://docs.google.com/gview?embedded=1&url=${encodeURIComponent(url)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-bold"
                >
                  Preview in Google Docs (new tab)
                </a>
                <a href={url} target="_blank" rel="noopener noreferrer" className="underline font-bold">
                  Open or download the PDF
                </a>
              </div>
            </div>
          ) : (
            <canvas ref={canvasRef} className="bg-white shadow-md max-w-none" aria-label={`${title}, page ${pageNumber}`} />
          )}
        </div>
      </div>
    </div>
  );
}
