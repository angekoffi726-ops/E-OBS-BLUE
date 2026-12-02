import React, { useEffect, useRef, useState } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  Minimize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfCharterViewerProps {
  pdfUrl: string;
  title: string;
  downloadFileName: string;
}

interface PdfCanvasPagesProps {
  pdfDoc: pdfjsLib.PDFDocumentProxy;
  zoom: number;
  maxHeightClass: string;
}

const PdfCanvasPages: React.FC<PdfCanvasPagesProps> = ({
  pdfDoc,
  zoom,
  maxHeightClass,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const [containerWidth, setContainerWidth] = useState(720);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const inner = Math.max(260, el.clientWidth - 24);
      setContainerWidth(inner);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    const activeTasks: Array<{ cancel: () => void }> = [];

    const renderPages = async () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2.25);

      for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum += 1) {
        if (cancelled) return;
        const canvas = canvasRefs.current[pageNum - 1];
        if (!canvas) continue;

        try {
          const page = await pdfDoc.getPage(pageNum);
          if (cancelled) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const fitScale = Math.min(containerWidth / baseViewport.width, 1.35);
          const displayScale = Math.max(0.4, fitScale * zoom);
          const renderScale = displayScale * dpr;

          const displayViewport = page.getViewport({ scale: displayScale });
          const renderViewport = page.getViewport({ scale: renderScale });

          canvas.width = Math.floor(renderViewport.width);
          canvas.height = Math.floor(renderViewport.height);
          canvas.style.width = `${Math.floor(displayViewport.width)}px`;
          canvas.style.height = `${Math.floor(displayViewport.height)}px`;

          const ctx = canvas.getContext('2d');
          if (!ctx) continue;

          const renderTask = page.render({
            canvasContext: ctx,
            canvas,
            viewport: renderViewport,
          });
          activeTasks.push(renderTask);
          await renderTask.promise;
        } catch (err) {
          if (
            err &&
            typeof err === 'object' &&
            'name' in err &&
            err.name === 'RenderingCancelledException'
          ) {
            return;
          }
        }
      }
    };

    void renderPages();

    return () => {
      cancelled = true;
      for (const task of activeTasks) {
        try {
          task.cancel();
        } catch {
          // Ignore cancellation error
        }
      }
    };
  }, [pdfDoc, zoom, containerWidth]);

  return (
    <div
      ref={containerRef}
      className={`${maxHeightClass} overflow-y-auto overflow-x-auto bg-[#EBE2D0] rounded-2xl border border-[#DDD0B7] p-3 sm:p-5 space-y-4`}
    >
      {Array.from({ length: pdfDoc.numPages }, (_, index) => {
        const pageNumber = index + 1;
        return (
          <div key={pageNumber} className="flex flex-col items-center gap-1.5">
            <div className="bg-white rounded-xl shadow-[0_4px_18px_-4px_rgba(15,32,75,0.12)] border border-[#DDD0B7] overflow-hidden">
              <canvas
                ref={(el) => {
                  canvasRefs.current[index] = el;
                }}
                aria-label={`Page ${pageNumber} sur ${pdfDoc.numPages}`}
                className="block"
              />
            </div>
            <span className="text-[11px] font-mono text-[#5B6478] tabular-nums">
              Page {pageNumber} / {pdfDoc.numPages}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export const PdfCharterViewer: React.FC<PdfCharterViewerProps> = ({
  pdfUrl,
  title,
  downloadFileName,
}) => {
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(false);

    const loadingTask = pdfjsLib.getDocument({ url: pdfUrl });
    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          void loadingTask.destroy();
          return;
        }
        setPdfDoc(doc);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError(true);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
      void loadingTask.destroy();
    };
  }, [pdfUrl]);

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen]);

  const zoomOut = () => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))));
  const zoomIn = () => setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))));
  const resetZoom = () => setZoom(1);

  const renderToolbar = (inModal: boolean) => (
    <div className="flex flex-wrap items-center justify-between gap-2.5 p-3 sm:px-4 bg-[#F5EFE2] border border-[#E2D4BC] rounded-2xl">
      <div className="flex items-center gap-2 text-xs font-medium text-[#0F204B]">
        <FileText className="w-4 h-4 text-[#1546C2] shrink-0" />
        <span className="font-semibold">
          {pdfDoc ? `${pdfDoc.numPages} pages` : 'Document PDF'}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={zoomOut}
          disabled={zoom <= 0.75}
          aria-label="Réduire le texte"
          className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center bg-white border border-[#DFD6C5] hover:bg-[#EFE6D5] disabled:opacity-45 text-[#0F204B] rounded-xl cursor-pointer"
        >
          <ZoomOut className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={resetZoom}
          title="Revenir à la taille normale"
          className="min-h-[38px] px-2.5 bg-white border border-[#DFD6C5] hover:bg-[#EFE6D5] text-xs font-mono font-semibold text-[#0F204B] rounded-xl tabular-nums cursor-pointer"
        >
          {Math.round(zoom * 100)}%
        </button>

        <button
          type="button"
          onClick={zoomIn}
          disabled={zoom >= 2}
          aria-label="Agrandir le texte"
          className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center bg-white border border-[#DFD6C5] hover:bg-[#EFE6D5] disabled:opacity-45 text-[#0F204B] rounded-xl cursor-pointer"
        >
          <ZoomIn className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => setIsFullscreen((prev) => !prev)}
          className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#DFD6C5] hover:bg-[#EFE6D5] text-xs font-semibold text-[#1546C2] rounded-xl cursor-pointer whitespace-nowrap"
        >
          {inModal ? (
            <>
              <Minimize2 className="w-3.5 h-3.5" />
              <span>Réduire</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Agrandir</span>
            </>
          )}
        </button>

        <a
          href={pdfUrl}
          download={downloadFileName}
          className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#1546C2] hover:bg-[#1138A0] text-white text-xs font-semibold rounded-full transition-colors whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5 text-[#F7BA41]" />
          <span>Télécharger</span>
        </a>
      </div>
    </div>
  );

  return (
    <div className="space-y-3.5">
      {renderToolbar(false)}

      {loading && (
        <div className="bg-[#F5EFE2] border border-[#E2D4BC] rounded-2xl p-8 text-center space-y-2">
          <p className="text-sm font-semibold text-[#0F204B]">
            Chargement du document officiel...
          </p>
          <p className="text-xs text-[#5B6478]">
            Veuillez patienter quelques secondes.
          </p>
        </div>
      )}

      {!loading && loadError && (
        <div className="bg-[#F5EFE2] border border-[#E2D4BC] rounded-2xl p-6 text-center space-y-4">
          <p className="text-sm font-semibold text-[#0F204B]">
            L&apos;affichage direct n&apos;est pas disponible sur ce navigateur.
          </p>
          <p className="text-xs text-[#556075]">
            Vous pouvez ouvrir ou télécharger le document officiel ci-dessous.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2 bg-white border border-[#DFD6C5] text-xs font-semibold text-[#1546C2] rounded-full"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Ouvrir le PDF</span>
            </a>
            <a
              href={pdfUrl}
              download={downloadFileName}
              className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2 bg-[#1546C2] text-white text-xs font-semibold rounded-full"
            >
              <Download className="w-4 h-4 text-[#F7BA41]" />
              <span>Télécharger le PDF</span>
            </a>
          </div>
        </div>
      )}

      {!loading && !loadError && pdfDoc && (
        <PdfCanvasPages
          pdfDoc={pdfDoc}
          zoom={zoom}
          maxHeightClass="max-h-[540px]"
        />
      )}

      {/* Fullscreen Comfortable Reader Modal */}
      {isFullscreen && pdfDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 bg-[#0F204B]/65 backdrop-blur-xs p-2 sm:p-6 flex flex-col"
        >
          <div className="bg-[#F3EAD8] border border-[#DDD0B7] rounded-3xl flex-1 flex flex-col overflow-hidden shadow-2xl max-w-5xl w-full mx-auto">
            <div className="px-4 sm:px-6 py-3.5 bg-white border-b border-[#E2D4BC] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-mono text-[#139AB8] font-semibold">
                  Document officiel
                </p>
                <h3 className="font-display text-sm sm:text-base font-bold text-[#0F204B] truncate">
                  {title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                aria-label="Fermer la lecture agrandie"
                className="w-10 h-10 rounded-full bg-[#F5EFE2] border border-[#DFD6C5] hover:bg-[#EAE0CC] flex items-center justify-center text-[#0F204B] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 sm:p-5 flex-1 flex flex-col gap-3 min-h-0">
              {renderToolbar(true)}
              <div className="flex-1 min-h-0 flex flex-col">
                <PdfCanvasPages
                  pdfDoc={pdfDoc}
                  zoom={zoom}
                  maxHeightClass="flex-1 h-full"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
