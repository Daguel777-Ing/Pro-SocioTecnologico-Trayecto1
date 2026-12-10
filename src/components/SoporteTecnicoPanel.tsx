import { useEffect, useState } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Layers,
  X,
  ZoomIn,
} from 'lucide-react';
import PdfCanvasViewer from './PdfCanvasViewer';

export default function SoporteTecnicoPanel() {
  const [soporteImgError, setSoporteImgError] = useState(false);
  const [infografiaImgError, setInfografiaImgError] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLightboxOpen]);

  return (
    <div>
      {/* Cabecera / banner superior con imagen /soporte-tecnico.png */}
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold text-[#B45309]">
            Operación del servicio · Atención multisede STU
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
            Soporte Técnico
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            Organiza cómo se clasifican las fallas actuales y futuras del
            convenio, los tiempos de respuesta acordados (SLA), las métricas de
            continuidad del servicio y los marcos que respaldan la atención en
            Caracas y las sedes regionales.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-gradient-to-br from-[#D97706]/45 via-[#1D4ED8]/35 to-[#0D9488]/35 p-[2px] shadow-2xl">
            <div className="relative overflow-hidden rounded-[calc(1.5rem-2px)] bg-[#0F172A]">
              {!soporteImgError ? (
                <img
                  src="/soporte-tecnico.png"
                  alt="Especialistas de soporte técnico gestionando reportes de soporte, acuerdos de nivel de servicio y asistencia multisede"
                  referrerPolicy="no-referrer"
                  onError={() => setSoporteImgError(true)}
                  className="h-64 w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02] sm:h-80 lg:h-[340px]"
                />
              ) : (
                <div className="flex h-64 w-full flex-col items-center justify-center bg-gradient-to-br from-[#B45309] via-[#1E3A8A] to-[#0F766E] p-8 text-center text-white sm:h-80 lg:h-[340px]">
                  <Layers
                    className="h-10 w-10 text-amber-200"
                    aria-hidden="true"
                  />
                  <p className="font-display mt-3 text-lg font-bold">
                    Centro de Operaciones y Soporte Técnico
                  </p>
                  <p className="mt-1 text-xs text-amber-100">
                    Recurso local: /soporte-tecnico.png
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/45 to-transparent px-6 pt-14 pb-5">
                <p className="text-xs font-medium text-amber-300">
                  Mesa de ayuda · 4 sedes conectadas
                </p>
                <p className="font-display mt-0.5 text-base font-semibold text-white">
                  Clasificación de incidencias, acuerdos SLA y continuidad operativa
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Documento formal completo en formato PDF */}
      <div className="mt-10">
        <section
          aria-labelledby="pdf-soporte-heading"
          className="rounded-3xl bg-gradient-to-br from-[#D97706]/40 via-[#1D4ED8]/30 to-[#0D9488]/35 p-[1.5px] shadow-md"
        >
          <div className="overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-white/95 p-5 backdrop-blur-md sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-stone-200/80 pb-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#B45309] to-[#1D4ED8] text-white shadow-[0_10px_24px_-6px_rgba(217,119,6,0.45)]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-xs font-bold tracking-wide text-[#B45309] tabular-nums">
                    Entrega formal · 11 páginas · Sección 13 B
                  </p>
                  <h3
                    id="pdf-soporte-heading"
                    className="font-display mt-0.5 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl"
                  >
                    Documento formal del trabajo (PDF — Normas UPEL/APA)
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="/Soporte-tecnico.pdf"
                  download="Soporte-tecnico.pdf"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#B45309] to-[#1D4ED8] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-6px_rgba(217,119,6,0.45)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Descargar PDF</span>
                </a>

                <a
                  href="/Soporte-tecnico.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-stone-200 bg-[#FAF8F3] px-4 py-2.5 text-xs font-semibold text-[#0F172A] shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:border-[#B45309]/50 hover:bg-white hover:text-[#B45309] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Abrir en pestaña nueva</span>
                </a>
              </div>
            </div>

            <div className="mt-6">
              <PdfCanvasViewer
                url="/Soporte-tecnico.pdf"
                downloadName="Soporte-tecnico.pdf"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Segundo documento formal completo en formato PDF: Decálogo del Soporte */}
      <div className="mt-10">
        <section
          aria-labelledby="pdf-decalogo-heading"
          className="rounded-3xl bg-gradient-to-br from-[#0D9488]/40 via-[#1D4ED8]/30 to-[#D97706]/35 p-[1.5px] shadow-md"
        >
          <div className="overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-white/95 p-5 backdrop-blur-md sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-stone-200/80 pb-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#1D4ED8] text-white shadow-[0_10px_24px_-6px_rgba(13,148,136,0.45)]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-xs font-bold tracking-wide text-[#0F766E] tabular-nums">
                    Entrega formal · 03 páginas · Sección 13 B
                  </p>
                  <h3
                    id="pdf-decalogo-heading"
                    className="font-display mt-0.5 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl"
                  >
                    Decálogo del Soporte: Trato Interpersonal al Usuario (PDF)
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="/Decalogo-soporte.pdf"
                  download="Decalogo-soporte.pdf"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#0F766E] to-[#1D4ED8] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-6px_rgba(13,148,136,0.45)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Descargar PDF</span>
                </a>

                <a
                  href="/Decalogo-soporte.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-stone-200 bg-[#FAF8F3] px-4 py-2.5 text-xs font-semibold text-[#0F172A] shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:border-[#0D9488]/50 hover:bg-white hover:text-[#0F766E] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Abrir en pestaña nueva</span>
                </a>
              </div>
            </div>

            <div className="mt-6">
              <PdfCanvasViewer
                url="/Decalogo-soporte.pdf"
                downloadName="Decalogo-soporte.pdf"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Infografía visual de marcos de referencia para el soporte técnico */}
      <div className="mt-10">
        <section
          aria-labelledby="infografia-soporte-heading"
          className="rounded-3xl bg-gradient-to-br from-[#0F766E]/40 via-[#D97706]/30 to-[#1D4ED8]/35 p-[1.5px] shadow-md"
        >
          <div className="overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-white/95 p-5 backdrop-blur-md sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-stone-200/80 pb-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#D97706] text-white shadow-[0_10px_24px_-6px_rgba(13,148,136,0.4)]">
                  <ImageIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-xs font-bold tracking-wide text-[#0F766E] tabular-nums">
                    Infografía visual · 03 capas · ITIL, COBIT e ISO/IEC 20000
                  </p>
                  <h3
                    id="infografia-soporte-heading"
                    className="font-display mt-0.5 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl"
                  >
                    Marcos de referencia para el soporte técnico
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#0F766E] to-[#B45309] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-6px_rgba(13,148,136,0.45)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] whitespace-nowrap shrink-0"
                >
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  <span>Ampliar infografía</span>
                </button>

                <a
                  href="/infografia-soporte.png"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-stone-200 bg-[#FAF8F3] px-4 py-2.5 text-xs font-semibold text-[#0F172A] shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:border-[#0D9488]/50 hover:bg-white hover:text-[#0F766E] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Abrir en tamaño completo</span>
                </a>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-stone-200/90 bg-[#FAF8F3] p-4 shadow-inner sm:p-8">
              {!infografiaImgError ? (
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  aria-label="Ampliar infografía de marcos de referencia para el soporte técnico"
                  className="group relative mx-auto block cursor-zoom-in overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-lg transition-all duration-200 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E]"
                >
                  <img
                    src="/infografia-soporte.png"
                    alt="Infografía sobre marcos de referencia para el soporte técnico: ITIL, COBIT e ISO/IEC 20000 aplicados a Aventura en los Paisajes"
                    referrerPolicy="no-referrer"
                    onError={() => setInfografiaImgError(true)}
                    className="mx-auto block h-auto max-h-[820px] w-full max-w-[740px] object-contain"
                  />
                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A]/80 px-3 py-1.5 text-[11px] font-semibold text-white opacity-90 shadow-md backdrop-blur-xs transition-opacity group-hover:opacity-100">
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clic para ampliar</span>
                  </span>
                </button>
              ) : (
                <div className="mx-auto flex max-w-[740px] flex-col items-center justify-center rounded-2xl border border-stone-200 bg-white p-10 text-center">
                  <ImageIcon
                    className="h-10 w-10 text-[#0F766E]"
                    aria-hidden="true"
                  />
                  <p className="font-display mt-3 text-base font-bold text-[#0F172A]">
                    Infografía de Marcos de Referencia (ITIL, COBIT e ISO/IEC 20000)
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Recurso local: /infografia-soporte.png
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Modal lightbox para ver la infografía ampliada */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="infografia-modal-title"
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#FAF8F3] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-stone-200 bg-white px-5 py-3.5">
              <div className="min-w-0">
                <h4
                  id="infografia-modal-title"
                  className="font-display truncate text-sm font-bold text-[#0F172A] sm:text-base"
                >
                  Marcos de referencia para el soporte técnico
                </h4>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="/infografia-soporte.png"
                  download="infografia-soporte.png"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-stone-200 bg-[#FAF8F3] px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F766E]/50 hover:text-[#0F766E] whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Descargar</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  aria-label="Cerrar vista ampliada"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-stone-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:bg-stone-100 hover:text-[#0F172A]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto bg-[#FAF8F3] p-4 sm:p-6">
              <img
                src="/infografia-soporte.png"
                alt="Vista ampliada de la infografía de marcos de referencia para el soporte técnico"
                referrerPolicy="no-referrer"
                className="mx-auto block h-auto w-full max-w-[820px] rounded-xl border border-stone-200 bg-white shadow-md"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
