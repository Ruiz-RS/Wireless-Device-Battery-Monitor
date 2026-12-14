import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BatteryHub — Monitor de Batería Inalámbrica en tu Barra de Tareas",
  description:
    "Consulta en tiempo real la batería de tu ratón, auriculares, teclado y mando inalámbrico directamente en la barra de tareas de Windows. Ligero, nativo en C++ y 100% en español.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-[#030014] font-[family-name:var(--font-inter)] text-slate-100 selection:bg-purple-500/30 selection:text-purple-100">
        {children}
      </body>
    </html>
  );
}
