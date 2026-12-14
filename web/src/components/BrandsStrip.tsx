const BRANDS = [
  { name: "Logitech", subtitle: "G Series / MX" },
  { name: "Razer", subtitle: "HyperSpeed" },
  { name: "SteelSeries", subtitle: "Arctis / Aerox" },
  { name: "Corsair", subtitle: "Slipstream" },
  { name: "HyperX", subtitle: "Cloud / Pulsefire" },
  { name: "PlayStation", subtitle: "DualSense" },
  { name: "Xbox", subtitle: "Wireless" },
  { name: "Samsung", subtitle: "Galaxy Buds" },
];

export function BrandsStrip() {
  return (
    <section
      id="marcas"
      aria-label="Marcas compatibles"
      className="border-y border-white/[0.06] bg-white/[0.015] py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-medium tracking-[0.2em] text-slate-400 uppercase">
          Compatible de forma nativa con más de 15 ecosistemas de hardware
        </p>

        <div className="mt-8 grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-6 sm:grid-cols-4 lg:grid-cols-8">
          {BRANDS.map((brand) => (
            <div
              key={brand.name}
              className="group flex flex-col items-center text-center text-white opacity-70 transition-opacity hover:opacity-100"
            >
              <span className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-tight text-white">
                {brand.name}
              </span>
              <span className="mt-0.5 text-[10px] tracking-wider text-slate-400 uppercase">
                {brand.subtitle}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
