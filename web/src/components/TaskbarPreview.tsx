"use client";

import { useState } from "react";

type WidgetStyle = "icono" | "anillo" | "compacto";

interface DemoDevice {
  id: string;
  name: string;
  brand: string;
  percent: number;
  charging?: boolean;
  low?: boolean;
  via: string;
  accent: string;
}

const DEVICES: DemoDevice[] = [
  {
    id: "mouse",
    name: "Logitech G Pro X Superlight",
    brand: "Logitech",
    percent: 93,
    via: "Receptor 2.4 GHz",
    accent: "#38BDF8",
  },
  {
    id: "headset",
    name: "SteelSeries Arctis Nova Pro",
    brand: "SteelSeries",
    percent: 30,
    via: "Estación base USB",
    accent: "#FB923C",
  },
  {
    id: "gamepad",
    name: "DualSense Wireless",
    brand: "PlayStation",
    percent: 16,
    low: true,
    via: "Bluetooth",
    accent: "#F87171",
  },
  {
    id: "keyboard",
    name: "Keychron Q1 Pro",
    brand: "Bluetooth",
    percent: 78,
    charging: true,
    via: "Cable USB",
    accent: "#60A5FA",
  },
];

function DeviceGlyph({ id }: { id: string }) {
  if (id === "mouse") {
    return (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
        <rect x="5.5" y="2.5" width="9" height="15" rx="4.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 5.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === "headset") {
    return (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
        <path d="M4 12v-1.5a6 6 0 0 1 12 0V12" stroke="currentColor" strokeWidth="1.5" />
        <rect x="3" y="11" width="3" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
        <rect x="14" y="11" width="3" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }
  if (id === "gamepad") {
    return (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
        <path
          d="M5.5 7h9a3.5 3.5 0 0 1 3.4 4.3l-.6 2.5a1.8 1.8 0 0 1-3 .8L12.7 13H7.3l-1.6 1.6a1.8 1.8 0 0 1-3-.8l-.6-2.5A3.5 3.5 0 0 1 5.5 7Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle cx="13.5" cy="10" r="0.8" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
      <rect x="2.5" y="5.5" width="15" height="9" rx="1.8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5.5 8.5h1.5M9 8.5h2M13 8.5h1.5M6.5 11.5h7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function TaskbarPreview() {
  const [style, setStyle] = useState<WidgetStyle>("icono");
  const [selected, setSelected] = useState<DemoDevice>(DEVICES[0]);

  return (
    <div className="mx-auto mt-14 w-full max-w-3xl">
      <div className="rounded-2xl border border-white/10 bg-[#070713]/85 p-4 shadow-[0_24px_80px_rgba(3,0,20,0.9)] backdrop-blur-xl sm:p-5">
        {/* Cabecera del simulador */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span>Vista previa interactiva · Barra de tareas de Windows 11</span>
          </div>

          <div
            role="group"
            aria-label="Estilo de visualización"
            className="inline-flex rounded-lg border border-white/10 bg-white/[0.03] p-0.5 text-xs"
          >
            {(
              [
                { id: "icono", label: "Icono" },
                { id: "anillo", label: "Anillo" },
                { id: "compacto", label: "Compacto" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStyle(opt.id)}
                className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                  style === opt.id
                    ? "bg-purple-600/80 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Barra simulada */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#0B0C1A] px-4 py-3">
          <div className="hidden items-center gap-2 text-xs text-slate-500 sm:flex">
            <span className="h-3.5 w-3.5 rounded-sm bg-sky-500/25 ring-1 ring-sky-400/40" />
            <span>Inicio</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {DEVICES.map((dev) => {
              const isSelected = selected.id === dev.id;
              const pctColor = dev.low
                ? "text-rose-400"
                : dev.charging
                  ? "text-sky-400"
                  : "text-slate-100";

              return (
                <button
                  key={dev.id}
                  type="button"
                  onClick={() => setSelected(dev)}
                  className={`group relative flex items-center gap-2 rounded-lg px-2.5 py-1.5 transition-all ${
                    isSelected
                      ? "bg-white/[0.09] ring-1 ring-purple-400/40"
                      : "hover:bg-white/[0.05]"
                  }`}
                >
                  {style === "anillo" ? (
                    <span className="relative flex h-8 w-8 items-center justify-center">
                      <svg className="h-8 w-8 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                        <circle
                          cx="18"
                          cy="18"
                          r="15"
                          fill="none"
                          stroke="rgba(255,255,255,0.12)"
                          strokeWidth="2.5"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="15"
                          fill="none"
                          stroke={dev.accent}
                          strokeWidth="2.5"
                          strokeDasharray={`${(dev.percent / 100) * 94.2} 94.2`}
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="absolute text-slate-200">
                        <DeviceGlyph id={dev.id} />
                      </span>
                    </span>
                  ) : style === "compacto" ? (
                    <div className="flex flex-col items-center">
                      <span style={{ color: dev.accent }}>
                        <DeviceGlyph id={dev.id} />
                      </span>
                      <span className={`mt-0.5 text-[11px] font-semibold tabular-nums ${pctColor}`}>
                        {dev.percent}%
                      </span>
                    </div>
                  ) : (
                    <>
                      <span style={{ color: dev.accent }}>
                        <DeviceGlyph id={dev.id} />
                      </span>
                      <span className={`text-sm font-medium tabular-nums ${pctColor}`}>
                        {dev.percent}%{dev.charging ? " ⚡" : ""}
                      </span>
                    </>
                  )}
                </button>
              );
            })}

            <div className="hidden border-l border-white/10 pl-3 text-right text-[11px] leading-tight text-slate-400 sm:block">
              <div className="font-medium text-slate-200">18:50</div>
              <div>13/12/2026</div>
            </div>
          </div>
        </div>

        {/* Tarjeta de detalle al seleccionar dispositivo */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 text-xs">
          <div className="flex items-center gap-2.5">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: selected.accent }}
            />
            <span className="font-medium text-white">{selected.name}</span>
            <span className="text-slate-400">· {selected.via}</span>
          </div>
          <div className="text-slate-300">
            {selected.charging
              ? "Cargando ⚡"
              : selected.low
                ? "Batería baja · Conectar cargador"
                : `Conectado · ${selected.percent}%`}
          </div>
        </div>
      </div>
    </div>
  );
}
