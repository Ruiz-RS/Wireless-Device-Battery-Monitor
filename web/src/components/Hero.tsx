import { TaskbarPreview } from "./TaskbarPreview";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-20 sm:pt-28 sm:pb-24">
      {/* Fondo espacial con estrellas sutiles */}
      <div className="space-stars pointer-events-none absolute inset-0 opacity-80" aria-hidden="true" />

      {/* Arco de luz degradada: púrpura neón (#9333EA / #A855F7) + azul profundo (#1E3A8A / #3B82F6) */}
      <div
        className="pointer-events-none absolute -top-44 left-1/2 h-[540px] w-[1100px] -translate-x-1/2 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(168,85,247,0.42) 0%, rgba(147,51,234,0.28) 32%, rgba(30,58,138,0.34) 62%, transparent 78%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-6 left-1/2 h-[260px] w-[820px] -translate-x-1/2 rounded-full border-t border-purple-400/35 bg-gradient-to-b from-blue-600/15 via-purple-600/10 to-transparent blur-xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/10 px-3.5 py-1 text-xs font-medium tracking-wide text-purple-200 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
          Nativo en C++ / Win32 · ~2 MB de RAM · 100% en Español
        </p>

        <h1 className="mx-auto mt-6 max-w-4xl font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          <span className="bg-gradient-to-r from-white via-purple-100 to-purple-400 bg-clip-text text-transparent">
            Toda tu batería inalámbrica, directa en la barra de tareas
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Supervisa al instante el nivel de carga de tu ratón, auriculares, teclado y mando en
          Windows sin instalar software pesado de fabricantes ni servicios en segundo plano.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="https://github.com/Ruiz-RS/Wireless-Device-Battery-Monitor/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-purple-600 px-7 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(168,85,247,0.45)] transition-all hover:bg-purple-500 hover:shadow-[0_0_34px_rgba(168,85,247,0.65)] sm:w-auto"
          >
            Descargar BatteryHub
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
              <path
                d="M10 3.5v9.5m0 0 3.5-3.5M10 13 6.5 9.5M4 15.5h12"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <a
            href="https://github.com/Ruiz-RS/Wireless-Device-Battery-Monitor"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-7 py-3 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-all hover:border-white/35 hover:bg-white/[0.09] sm:w-auto"
          >
            Ver código en GitHub
          </a>
        </div>

        <TaskbarPreview />
      </div>
    </section>
  );
}
