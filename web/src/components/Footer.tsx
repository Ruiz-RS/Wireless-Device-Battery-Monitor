export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <p>
          BatteryHub · Edición en Español · Software libre bajo licencia MIT.
        </p>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/Ruiz-RS/Wireless-Device-Battery-Monitor"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Repositorio en GitHub
          </a>
          <a
            href="https://github.com/Ruiz-RS/Wireless-Device-Battery-Monitor/blob/main/PRIVACY.md"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Privacidad
          </a>
        </div>
      </div>
    </footer>
  );
}
