import { useEffect, useRef, useState } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  Loader2,
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfCanvasViewerProps {
  url: string;
  downloadName?: string;
}

export default function PdfCanvasViewer({
  url,
  downloadName = 'Habilidades-tecnicas.pdf',
}: PdfCanvasViewerProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const pagesHostRef = useRef<HTMLDivElement | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [renderedPages, setRenderedPages] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let activeRenderTask: pdfjsLib.RenderTask | null = null;
    const host = pagesHostRef.current;

    if (!host) return;

    host.replaceChildren();
    setIsLoading(true);
    setHasError(false);
    setRenderedPages(0);
    setTotalPages(0);

    const loadingTask = pdfjsLib.getDocument({ url });

    async function renderDocument() {
      try {
        const pdf = await loadingTask.promise;
        if (cancelled || !host) return;

        setTotalPages(pdf.numPages);

        const availableWidth = Math.max(
          (scrollContainerRef.current?.clientWidth ?? 820) - 48,
          320
        );
        const targetCssWidth = Math.min(availableWidth, 820);
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
          if (cancelled) break;

          const page = await pdf.getPage(pageNumber);
          if (cancelled) break;

          const baseViewport = page.getViewport({ scale: 1 });
          const fitScale = targetCssWidth / baseViewport.width;
          const renderViewport = page.getViewport({
            scale: fitScale * pixelRatio,
          });
          const cssViewport = page.getViewport({ scale: fitScale });

          const pageCard = document.createElement('div');
          pageCard.className =
            'w-full max-w-[820px] overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm';

          const pageHeader = document.createElement('div');
          pageHeader.className =
            'flex items-center justify-between border-b border-stone-100 bg-[#FAF8F3] px-4 py-2 text-[11px] font-medium text-slate-500';

          const leftLabel = document.createElement('span');
          leftLabel.textContent = 'Documento formal del trabajo';

          const rightLabel = document.createElement('span');
          rightLabel.className = 'font-mono font-semibold text-[#1D4ED8] tabular-nums';
          rightLabel.textContent = `Página ${pageNumber} de ${pdf.numPages}`;

          pageHeader.appendChild(leftLabel);
          pageHeader.appendChild(rightLabel);

          const canvas = document.createElement('canvas');
          canvas.width = Math.floor(renderViewport.width);
          canvas.height = Math.floor(renderViewport.height);
          canvas.style.width = '100%';
          canvas.style.height = 'auto';
          canvas.style.maxHeight = `${Math.ceil(cssViewport.height * 1.4)}px`;
          canvas.className = 'block bg-white';
          canvas.setAttribute(
            'aria-label',
            `Página ${pageNumber} de ${pdf.numPages} del documento PDF`
          );

          const context = canvas.getContext('2d');
          if (!context) {
            throw new Error('No se pudo inicializar el contexto 2D del lienzo.');
          }

          pageCard.appendChild(pageHeader);
          pageCard.appendChild(canvas);

          activeRenderTask = page.render({
            canvas,
            canvasContext: context,
            viewport: renderViewport,
          });

          await activeRenderTask.promise;
          activeRenderTask = null;

          if (cancelled) break;

          host.appendChild(pageCard);
          setRenderedPages(pageNumber);
        }

        if (!cancelled) {
          setIsLoading(false);
        }
      } catch (err) {
        if (cancelled) return;
        if (
          err &&
          typeof err === 'object' &&
          'name' in err &&
          err.name === 'RenderingCancelledException'
        ) {
          return;
        }
        setHasError(true);
        setIsLoading(false);
      }
    }

    void renderDocument();

    return () => {
      cancelled = true;
      if (activeRenderTask) {
        activeRenderTask.cancel();
      }
      void loadingTask.destroy();
      host.replaceChildren();
    };
  }, [url]);

  return (
    <div
      ref={scrollContainerRef}
      className="relative h-[650px] w-full overflow-y-auto rounded-xl border border-stone-200 bg-slate-100/90 p-3 shadow-inner sm:p-6"
    >
      {isLoading && !hasError && (
        <div className="mb-4 flex items-center justify-center gap-2.5 rounded-xl border border-[#1D4ED8]/20 bg-white/95 px-4 py-3 text-xs font-semibold text-[#1D4ED8] shadow-xs">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          <span>
            {totalPages > 0
              ? `Renderizando páginas del documento (${renderedPages}/${totalPages})...`
              : 'Cargando documento PDF...'}
          </span>
        </div>
      )}

      {hasError ? (
        <div className="flex h-full min-h-[340px] flex-col items-center justify-center rounded-xl border border-stone-200 bg-white p-8 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#1D4ED8]">
            <FileText className="h-7 w-7" aria-hidden="true" />
          </div>
          <h4 className="font-display mt-4 text-lg font-bold text-[#0F172A]">
            No se pudo renderizar el documento en este momento
          </h4>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
            Puedes abrir o descargar directamente el archivo completo usando los
            siguientes botones:
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={url}
              download={downloadName}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#1D4ED8] to-[#0F766E] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Descargar PDF</span>
            </a>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-stone-200 bg-[#FAF8F3] px-4 py-2.5 text-xs font-semibold text-[#0F172A] shadow-xs transition-all duration-150 hover:border-[#1D4ED8]/50 hover:bg-white hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Abrir en pestaña nueva</span>
            </a>
          </div>
        </div>
      ) : (
        <div
          ref={pagesHostRef}
          className="mx-auto flex max-w-[820px] flex-col items-center gap-5"
        />
      )}
    </div>
  );
}
