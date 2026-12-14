const CAPABILITIES = [
  {
    tag: "Arquitectura",
    title: "Cero sobrecarga en tu sistema",
    description:
      "Escrito en C++17 puro sobre Win32, Direct2D y HID nativo. Ocupa unos 350 KB en disco y apenas 2 MB de memoria RAM, sin Electron ni runtimes externos.",
  },
  {
    tag: "Alertas",
    title: "Notificaciones inteligentes",
    description:
      "Configura umbrales personalizados por dispositivo, avisos críticos al 10% y 5%, y alertas de carga completa para cuidar la salud de tu batería.",
  },
  {
    tag: "Analítica",
    title: "Historial local y previsión",
    description:
      "Registra localmente hasta 30 días de lecturas, tasas de consumo diario y sesiones de carga para estimar las horas de autonomía restantes.",
  },
  {
    tag: "Audio y Media",
    title: "Mezclador por app y En reproducción",
    description:
      "Controla el volumen individual de cada aplicación desde la bandeja, silencia el micrófono con atajos globales y visualiza lo que está sonando.",
  },
];

export function FeaturesSection() {
  return (
    <section id="caracteristicas" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-purple-400 uppercase">
          Ingeniería enfocada en el rendimiento
        </p>
        <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Diseñado para desaparecer en tu barra de tareas
        </h2>
        <p className="mt-3 text-base text-slate-400">
          Sin telemetría, sin cuentas en la nube y con traducción completa al español en cada menú,
          gráfica y notificación.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {CAPABILITIES.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-purple-500/35 hover:bg-white/[0.035]"
          >
            <span className="text-xs font-medium tracking-wider text-purple-300 uppercase">
              {item.tag}
            </span>
            <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-white">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
          </div>
        ))}
      </div>

      {/* Sección de historial e instalación rápida */}
      <div
        id="historial"
        className="mt-12 grid gap-6 rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-950/25 via-[#070713] to-blue-950/20 p-6 sm:p-8 lg:grid-cols-2 lg:items-center"
      >
        <div>
          <span className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
            100% Local y Privado
          </span>
          <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
            Panel de dispositivos e historial de 30 días
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Haz clic sobre cualquier periférico para abrir su gráfica nativa de 24 horas, 7 días o
            30 días, comparar el consumo entre dispositivos y revisar cuándo fue la última carga.
            Todos los datos permanecen exclusivamente en tu equipo.
          </p>
        </div>

        <div
          id="instalacion"
          className="rounded-xl border border-white/10 bg-[#04040C] p-5 font-mono text-xs text-slate-300"
        >
          <div className="mb-3 flex items-center justify-between text-[11px] text-slate-500">
            <span>Compilación desde el código fuente (Windows / MSVC)</span>
            <span>C++17</span>
          </div>
          <pre className="overflow-x-auto leading-relaxed text-purple-200">
            <code>{`git clone https://github.com/Ruiz-RS/Wireless-Device-Battery-Monitor.git
cd Wireless-Device-Battery-Monitor
build-msvc.bat`}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
