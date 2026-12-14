"use client";

import { useState } from "react";

const NAV_LINKS = [
  { href: "#caracteristicas", label: "Características" },
  { href: "#marcas", label: "Dispositivos" },
  { href: "#historial", label: "Historial" },
  { href: "#instalacion", label: "Instalación" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#030014]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Izquierda: Logotipo tipográfico + icono de nodo minimalista */}
        <a
          href="#"
          className="group flex items-center gap-2.5 text-white transition-opacity hover:opacity-90"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple-500/30 bg-purple-500/10 shadow-[0_0_16px_rgba(168,85,247,0.25)]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4 text-purple-300"
              aria-hidden="true"
            >
              <circle cx="6" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.75" />
              <circle cx="18" cy="6.5" r="2.2" stroke="currentColor" strokeWidth="1.75" />
              <circle cx="18" cy="17.5" r="2.2" stroke="currentColor" strokeWidth="1.75" />
              <path
                d="M8.1 11.1 15.9 7.4M8.1 12.9l7.8 3.7"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight">
            Battery<span className="text-purple-400">Hub</span>
          </span>
        </a>

        {/* Centro: Navegación principal */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Derecha: CTA destacado + menú móvil */}
        <div className="flex items-center gap-3">
          <a
            href="#instalacion"
            className="hidden rounded-full border border-purple-400/35 bg-purple-500/15 px-4 py-1.5 text-sm font-medium text-purple-100 shadow-[0_0_20px_rgba(147,51,234,0.25)] transition-all hover:border-purple-400/70 hover:bg-purple-500/25 sm:inline-flex"
          >
            Descargar
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.08] md:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
              {open ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Menú móvil"
          className="border-t border-white/[0.07] bg-[#05050A]/95 px-4 py-4 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.05] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#instalacion"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center rounded-full bg-purple-600 px-4 py-2 text-sm font-medium text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]"
            >
              Descargar Gratis
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
