import { Fragment, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Cpu,
  ExternalLink,
  FileText,
  HardDrive,
  Laptop,
  Mail,
  MapPin,
  MonitorCheck,
  MonitorSmartphone,
  Network,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { motion } from 'motion/react';
import { INVENTARIO_TECNICO } from '../data/inventarioData';

const DASHBOARD_URL =
  'https://datastudio.google.com/embed/reporting/12cb78d3-4221-4f5c-9dc6-d832217e809d/page/3nZDG';

function OfficialMailEmblem() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-7 w-7"
    >
      <path
        d="M5 24.5H8.8V15.3L3.5 11.4V23C3.5 23.83 4.17 24.5 5 24.5Z"
        fill="#4285F4"
      />
      <path
        d="M23.2 24.5H27C27.83 24.5 28.5 23.83 28.5 23V11.4L23.2 15.3V24.5Z"
        fill="#34A853"
      />
      <path
        d="M23.2 8.9V15.3L28.5 11.4V9.7C28.5 7.85 26.4 6.8 24.9 7.9L23.2 8.9Z"
        fill="#FBBC04"
      />
      <path
        d="M8.8 15.3V8.9L16 14.2L23.2 8.9V15.3L16 20.6L8.8 15.3Z"
        fill="#EA4335"
      />
      <path
        d="M3.5 9.7V11.4L8.8 15.3V8.9L7.1 7.9C5.6 6.8 3.5 7.85 3.5 9.7Z"
        fill="#C5221F"
      />
    </svg>
  );
}

function OfficialWhatsAppEmblem() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-7 w-7"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 3C8.82 3 3 8.82 3 16C3 18.42 3.66 20.69 4.82 22.64L3.35 28.02L8.86 26.58C10.97 27.74 13.41 28.4 16 28.4C23.18 28.4 29 22.58 29 15.4C29 8.22 23.18 3 16 3Z"
        fill="#25D366"
      />
      <path
        d="M21.84 18.88C21.52 18.72 19.94 17.94 19.65 17.83C19.35 17.73 19.14 17.67 18.92 17.99C18.71 18.31 18.09 19.04 17.9 19.25C17.72 19.47 17.53 19.49 17.21 19.33C16.89 19.17 15.86 18.83 14.64 17.74C13.69 16.9 13.05 15.85 12.86 15.53C12.68 15.21 12.84 15.04 13 14.88C13.14 14.74 13.32 14.51 13.48 14.32C13.64 14.13 13.7 14 13.8 13.79C13.91 13.57 13.86 13.38 13.78 13.22C13.7 13.06 13.06 11.49 12.79 10.85C12.53 10.22 12.26 10.31 12.06 10.3C11.88 10.29 11.66 10.29 11.45 10.29C11.23 10.29 10.88 10.37 10.59 10.69C10.29 11.01 9.46 11.79 9.46 13.36C9.46 14.93 10.61 16.46 10.77 16.67C10.93 16.89 13.04 20.14 16.27 21.53C17.04 21.86 17.64 22.06 18.11 22.21C18.88 22.46 19.58 22.42 20.14 22.34C20.76 22.25 22.04 21.56 22.31 20.81C22.58 20.06 22.58 19.42 22.5 19.28C22.42 19.15 22.16 19.04 21.84 18.88Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

interface EquipmentDistribution {
  id: string;
  sede: string;
  city: string;
  count: number;
  supportType: string;
  isHeadquarters?: boolean;
}

const EQUIPMENT_DISTRIBUTION: EquipmentDistribution[] = [
  {
    id: 'central',
    sede: 'Sede Central',
    city: 'Caracas',
    count: 16,
    supportType: 'Soporte presencial',
    isHeadquarters: true,
  },
  {
    id: 'guayana',
    sede: 'Sucursal Guayana',
    city: 'Bolívar',
    count: 8,
    supportType: 'Soporte remoto',
  },
  {
    id: 'andes',
    sede: 'Sucursal Andes',
    city: 'Mérida',
    count: 8,
    supportType: 'Soporte remoto',
  },
  {
    id: 'insular',
    sede: 'Sucursal Insular',
    city: 'Margarita',
    count: 8,
    supportType: 'Soporte remoto',
  },
];

const SUPPORT_STEPS = [
  {
    step: '01',
    label: 'Paso 1',
    title: 'Reporte Estandarizado',
    description:
      'El trabajador reporta la falla enviando un mensaje al correo electrónico de soporte o al WhatsApp oficial de soporte (indicando sede, equipo y falla), evitando avisos sueltos de pasillo.',
    accent: 'text-[#1D4ED8]',
    iconBg: 'bg-[#1D4ED8] text-white',
    borderAccent: 'border-t-[#1D4ED8]',
    icon: Mail,
  },
  {
    step: '02',
    label: 'Paso 2',
    title: 'Triaje y Diagnóstico Remoto',
    description:
      'El técnico revisa el reporte recibido por correo o WhatsApp y se conecta vía AnyDesk (si el equipo tiene red) para intentar resolverlo a distancia, especialmente vital para las sucursales.',
    accent: 'text-[#0F766E]',
    iconBg: 'bg-[#0F766E] text-white',
    borderAccent: 'border-t-[#0D9488]',
    icon: MonitorSmartphone,
  },
  {
    step: '03',
    label: 'Paso 3',
    title: 'Intervención Física',
    description:
      'Si es hardware, en la Sede Central se repara en sitio. En sucursales, se gestiona el envío del repuesto y se guía al usuario localmente.',
    accent: 'text-[#B45309]',
    iconBg: 'bg-[#D97706] text-white',
    borderAccent: 'border-t-[#D97706]',
    icon: Wrench,
  },
  {
    step: '04',
    label: 'Paso 4',
    title: 'Cierre y SLA',
    description:
      'Se anota la solución en el registro interno de soporte, se avisa al usuario por correo o WhatsApp y se confirma su conformidad para cerrar el caso.',
    accent: 'text-[#3730A3]',
    iconBg: 'bg-[#3730A3] text-white',
    borderAccent: 'border-t-[#4338CA]',
    icon: ClipboardCheck,
  },
];

type InventoryFilter = 'todos' | 'operativos' | 'criticos';

export default function DiagnosticoTecnologico() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filter, setFilter] = useState<InventoryFilter>('todos');
  const [openSpecIds, setOpenSpecIds] = useState<Record<string, boolean>>({});

  const filteredDevices = INVENTARIO_TECNICO.filter((item) => {
    if (filter === 'operativos') return item.severity === 'ok';
    if (filter === 'criticos') return item.severity !== 'ok';
    return true;
  });

  const visibleRows = filteredDevices.slice(
    0,
    isExpanded ? filteredDevices.length : 6
  );

  const toggleSpecRow = (id: string) => {
    setOpenSpecIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <motion.section
      id="diagnostico-tecnologico"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      aria-labelledby="tech-diagnosis-heading"
      className="mt-14 scroll-mt-24"
    >
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs sm:p-10">
        {/* Encabezado principal */}
        <div className="flex flex-col justify-between gap-4 border-b border-stone-100 pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1D4ED8]">
              <MonitorCheck className="h-4 w-4" aria-hidden="true" />
              <span>Auditoría de infraestructura · 40 equipos</span>
            </div>
            <h2
              id="tech-diagnosis-heading"
              className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              Diagnóstico Tecnológico e Inventario
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
            <span>
              Total:{' '}
              <strong className="font-mono text-sm font-semibold text-[#0F172A] tabular-nums">
                40
              </strong>
            </span>
            <span aria-hidden="true" className="text-stone-300">
              ·
            </span>
            <span>
              Operativos:{' '}
              <strong className="font-mono text-sm font-semibold text-[#0F766E] tabular-nums">
                22
              </strong>
            </span>
            <span aria-hidden="true" className="text-stone-300">
              ·
            </span>
            <span>
              Críticos / Fallas:{' '}
              <strong className="font-mono text-sm font-semibold text-[#B45309] tabular-nums">
                18
              </strong>
            </span>
          </div>
        </div>

        {/* 1. Ubicación Física de los Equipos (Texto y Tarjetas resumen) */}
        <div className="mt-8" aria-labelledby="distribucion-equipos-heading">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#0F766E]">
                01. Distribución territorial
              </p>
              <h3
                id="distribucion-equipos-heading"
                className="font-display mt-1 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl"
              >
                Ubicación Física de los Equipos
              </h3>
            </div>
            <p className="text-xs text-slate-500">
              40 computadores asignados en 4 sedes nacionales
            </p>
          </div>

          <p className="mt-3 max-w-4xl text-[15px] leading-[1.75] text-slate-700 sm:text-base">
            La organización cuenta con un inventario de 40 equipos informáticos
            distribuidos entre la Sede Central y las 3 sucursales. Tras una
            auditoría reciente, se determinó que 22 equipos se encuentran
            operativos, mientras que 18 equipos presentan fallas severas o son
            tecnológicamente obsoletos, limitando la productividad de los
            trabajadores.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EQUIPMENT_DISTRIBUTION.map((item) => (
              <div
                key={item.id}
                className={`flex flex-col justify-between rounded-xl border p-5 transition-transform duration-150 hover:-translate-y-0.5 ${
                  item.isHeadquarters
                    ? 'border-[#1D4ED8]/45 bg-gradient-to-br from-[#EFF6FF] via-white to-[#FAF8F3] shadow-sm'
                    : 'border-stone-200 bg-[#FAF8F3]/70'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      item.isHeadquarters
                        ? 'bg-[#1D4ED8] text-white'
                        : 'border border-stone-200 bg-white text-[#0F766E]'
                    }`}
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span
                    className={`font-mono text-2xl font-bold tabular-nums ${
                      item.isHeadquarters ? 'text-[#1D4ED8]' : 'text-[#0F172A]'
                    }`}
                  >
                    {String(item.count).padStart(2, '0')}
                  </span>
                </div>

                <div className="mt-4">
                  <h4 className="font-display text-base font-bold text-[#0F172A]">
                    {item.sede}{' '}
                    <span className="font-normal text-slate-500">
                      ({item.city})
                    </span>
                  </h4>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    {item.count} equipos · {item.supportType}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Gráficas Estadísticas (Dashboard) */}
        <div
          className="mt-12 border-t border-stone-100 pt-9"
          aria-labelledby="dashboard-estadisticas-heading"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#1D4ED8]">
                02. Analítica de incidencias
              </p>
              <h3
                id="dashboard-estadisticas-heading"
                className="font-display mt-1 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl"
              >
                Gráficas Estadísticas
              </h3>
            </div>
            <p className="text-xs text-slate-500">
              Tablero interactivo de fallas y estado de la plataforma
            </p>
          </div>

          <div className="mt-5 overflow-hidden rounded-xl border border-stone-200 bg-[#FAF8F3] shadow-xs">
            <div className="flex items-center justify-between gap-4 border-b border-stone-200/80 bg-white/85 px-4 py-2.5 text-xs text-slate-600">
              <span className="font-medium text-[#0F172A]">
                Dashboard de Diagnóstico Tecnológico (Looker Studio)
              </span>
              <a
                href={DASHBOARD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#1D4ED8] transition-colors hover:text-[#0F766E] whitespace-nowrap shrink-0"
              >
                <span>Abrir en pantalla completa</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="w-full bg-white">
              <iframe
                title="Tablero interactivo de Diagnóstico Tecnológico e Inventario"
                width="100%"
                height="600px"
                src={DASHBOARD_URL}
                frameBorder="0"
                allowFullScreen
                sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                className="block h-[500px] w-full border-0 sm:h-[600px]"
              />
            </div>
          </div>
        </div>

        {/* 3. Inventario Detallado de Equipos (Auditoría Técnica Completa) */}
        <div
          className="mt-12 border-t border-stone-100 pt-9"
          aria-labelledby="inventario-detallado-heading"
        >
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold text-[#B45309]">
                03. Auditoría técnica universitaria ({INVENTARIO_TECNICO.length}{' '}
                equipos)
              </p>
              <h3
                id="inventario-detallado-heading"
                className="font-display mt-1 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl"
              >
                Inventario Detallado de Equipos
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Haz clic en «Ver ficha técnica» para consultar tarjeta madre,
                expansión, memoria y diagnóstico de falla.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Interactive segmented filter */}
              <div
                role="group"
                aria-label="Filtrar equipos por estado"
                className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-[#FAF8F3] p-1"
              >
                <button
                  type="button"
                  onClick={() => setFilter('todos')}
                  className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    filter === 'todos'
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  Todos (40)
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('operativos')}
                  className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    filter === 'operativos'
                      ? 'bg-white text-[#0F766E] shadow-xs'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  Operativos (22)
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('criticos')}
                  className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    filter === 'criticos'
                      ? 'bg-white text-rose-700 shadow-xs'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  Críticos / Fallas (18)
                </button>
              </div>

              <p className="font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                Mostrando {visibleRows.length} de {filteredDevices.length}
              </p>
            </div>
          </div>

          <div
            id="tabla-inventario-equipos"
            className="mt-5 overflow-x-auto rounded-xl border border-stone-200 bg-white"
          >
            <table className="min-w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-[#FAF8F3] text-xs font-semibold text-slate-600">
                  <th scope="col" className="px-4 py-3.5 whitespace-nowrap">
                    ID
                  </th>
                  <th scope="col" className="px-4 py-3.5 whitespace-nowrap">
                    Ubicación (Sede + Puesto)
                  </th>
                  <th scope="col" className="px-4 py-3.5 whitespace-nowrap">
                    Equipo y Procesador
                  </th>
                  <th scope="col" className="px-4 py-3.5 whitespace-nowrap">
                    SO y Arquitectura
                  </th>
                  <th scope="col" className="px-4 py-3.5 whitespace-nowrap">
                    Estado
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3.5 text-right whitespace-nowrap"
                  >
                    Ficha técnica
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {visibleRows.map((row, idx) => {
                  const isSpecOpen = Boolean(openSpecIds[row.id]);
                  return (
                    <Fragment key={row.id}>
                      <motion.tr
                        initial={idx >= 6 ? { opacity: 0, y: 4 } : false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.16,
                          delay:
                            idx >= 6 ? Math.min((idx - 6) * 0.01, 0.18) : 0,
                        }}
                        className={`transition-colors ${
                          isSpecOpen
                            ? 'bg-[#EFF6FF]/45'
                            : 'hover:bg-[#FAF8F3]/60'
                        }`}
                      >
                        {/* ID */}
                        <td className="font-mono px-4 py-3.5 align-top text-xs font-semibold text-[#1D4ED8] tabular-nums whitespace-nowrap">
                          {row.id}
                        </td>

                        {/* Ubicación (Sede + Puesto) */}
                        <td className="px-4 py-3.5 align-top">
                          <p className="text-xs font-semibold text-[#0F172A] whitespace-nowrap">
                            {row.sede}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-600">
                            {row.puesto}
                          </p>
                        </td>

                        {/* Equipo y Procesador (con generación) */}
                        <td className="px-4 py-3.5 align-top">
                          <p className="text-xs font-semibold text-[#0F172A] whitespace-nowrap">
                            {row.equipo}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-600 whitespace-nowrap">
                            {row.procesador}
                          </p>
                        </td>

                        {/* SO y Arquitectura */}
                        <td className="px-4 py-3.5 align-top">
                          <p className="text-xs font-medium text-slate-800 whitespace-nowrap">
                            {row.sistemaOperativo}
                          </p>
                          <p className="font-mono mt-0.5 text-[11px] text-slate-500 tabular-nums whitespace-nowrap">
                            {row.arquitectura}
                          </p>
                        </td>

                        {/* Estado */}
                        <td className="px-4 py-3.5 align-top whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                              row.severity === 'ok'
                                ? 'text-[#0F766E]'
                                : row.severity === 'warning'
                                  ? 'text-[#B45309]'
                                  : 'text-rose-700'
                            }`}
                          >
                            {row.severity === 'ok' && (
                              <CheckCircle2
                                className="h-4 w-4 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            {row.severity === 'warning' && (
                              <HardDrive
                                className="h-4 w-4 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            {row.severity === 'critical' && (
                              <AlertTriangle
                                className="h-4 w-4 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            <span>{row.estado}</span>
                          </span>
                        </td>

                        {/* Botón Ver ficha técnica */}
                        <td className="px-4 py-3.5 text-right align-top whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => toggleSpecRow(row.id)}
                            aria-expanded={isSpecOpen}
                            aria-controls={`ficha-${row.id}`}
                            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                              isSpecOpen
                                ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                                : 'border-stone-200 bg-white text-[#0F172A] hover:border-[#1D4ED8]/50 hover:text-[#1D4ED8]'
                            }`}
                          >
                            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>
                              {isSpecOpen ? 'Ocultar ficha' : 'Ver ficha técnica'}
                            </span>
                          </button>
                        </td>
                      </motion.tr>

                      {/* Fila desplegable con ficha técnica completa */}
                      {isSpecOpen && (
                        <tr
                          id={`ficha-${row.id}`}
                          className="bg-[#FAF8F3]/90"
                        >
                          <td colSpan={6} className="px-4 py-4 sm:px-6">
                            <div className="grid grid-cols-1 gap-4 rounded-xl border border-stone-200 bg-white p-4 sm:p-5 md:grid-cols-2 lg:grid-cols-4">
                              <div className="space-y-1">
                                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#1D4ED8]">
                                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Tarjeta Madre</span>
                                </div>
                                <p className="text-xs font-medium text-[#0F172A]">
                                  {row.tarjetaMadre}
                                </p>
                              </div>

                              <div className="space-y-1">
                                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#0F766E]">
                                  <Network
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>Video y Tarjetas de Red</span>
                                </div>
                                <p className="text-xs leading-relaxed text-slate-700">
                                  {row.tarjetasExpansion}
                                </p>
                              </div>

                              <div className="space-y-1">
                                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#3730A3]">
                                  <HardDrive
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>RAM y Almacenamiento</span>
                                </div>
                                <p className="font-mono text-xs leading-relaxed text-slate-700 tabular-nums">
                                  {row.ramAlmacenamiento}
                                </p>
                              </div>

                              <div className="space-y-1">
                                <div
                                  className={`flex items-center gap-1.5 text-[11px] font-semibold ${
                                    row.severity === 'ok'
                                      ? 'text-[#0F766E]'
                                      : row.severity === 'warning'
                                        ? 'text-[#B45309]'
                                        : 'text-rose-700'
                                  }`}
                                >
                                  <AlertTriangle
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>Diagnóstico Técnico</span>
                                </div>
                                <p className="text-xs leading-relaxed text-slate-700">
                                  {row.diagnostico}
                                </p>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredDevices.length > 6 && (
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={() => setIsExpanded((prev) => !prev)}
                aria-expanded={isExpanded}
                aria-controls="tabla-inventario-equipos"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-stone-300 bg-[#FAF8F3] px-5 py-2.5 text-sm font-medium text-[#0F172A] shadow-xs transition-all duration-150 hover:border-[#1D4ED8] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0"
              >
                <span>
                  {isExpanded
                    ? 'Ver menos'
                    : `Ver inventario completo (${filteredDevices.length} equipos)`}
                </span>
                {isExpanded ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          )}
        </div>

        {/* 4. Software de Atención de Fallas (Tarjetas informativas) */}
        <div
          className="mt-12 border-t border-stone-100 pt-9"
          aria-labelledby="software-atencion-heading"
        >
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8]">
              04. Herramientas operativas del Departamento de Tecnología
            </p>
            <h3
              id="software-atencion-heading"
              className="font-display mt-1 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl"
            >
              Software de Atención de Fallas
            </h3>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-xl border border-[#1D4ED8]/30 bg-[#EFF6FF]/65 p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-stone-200/90 bg-white shadow-xs"
                      title="Correo electrónico institucional"
                    >
                      <OfficialMailEmblem />
                    </div>
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-200/90 bg-white shadow-xs"
                      title="WhatsApp oficial de soporte"
                    >
                      <OfficialWhatsAppEmblem />
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#1D4ED8]">
                    Canales de Atención
                  </span>
                </div>

                <h4 className="font-display mt-4 text-lg font-bold text-[#0F172A]">
                  Correo y WhatsApp de Soporte
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  Recepción ordenada de fallas por correo electrónico
                  institucional y línea oficial de WhatsApp de soporte, con
                  registro interno de seguimiento para las cuatro sedes.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-[#0D9488]/30 bg-[#0D9488]/6 p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F766E] text-white shadow-xs">
                <Laptop className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#0F766E]">
                  Soporte Remoto
                </p>
                <h4 className="font-display mt-1 text-lg font-bold text-[#0F172A]">
                  AnyDesk o TeamViewer
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  Intervención directa y segura sobre los equipos de las 3
                  sucursales del interior sin necesidad de traslados físicos
                  inmediatos.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 5. Cumplimiento de Normas de Atención al Usuario (Esquema de trabajo por pasos) */}
        <div
          className="mt-12 border-t border-stone-100 pt-9"
          aria-labelledby="protocolo-soporte-heading"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#3730A3]">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <span>05. Protocolo de soporte técnico</span>
              </div>
              <h3
                id="protocolo-soporte-heading"
                className="font-display mt-1 text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl"
              >
                Cumplimiento de Normas de Atención al Usuario
              </h3>
            </div>
            <p className="text-xs text-slate-500">
              Flujo obligatorio de atención en 4 etapas
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SUPPORT_STEPS.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.step}
                  className={`flex flex-col justify-between rounded-xl border border-stone-200 border-t-2 ${item.borderAccent} bg-[#FAF8F3]/75 p-5`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.iconBg}`}
                      >
                        <IconComponent className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span
                        className={`font-mono text-xs font-bold tabular-nums ${item.accent}`}
                      >
                        {item.label}
                      </span>
                    </div>

                    <h4 className="font-display mt-4 text-base font-bold text-[#0F172A]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
