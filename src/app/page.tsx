import Link from "next/link";
import { Zap, ShieldCheck, UserCheck, Layers, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col justify-between selection:bg-amber-500/30 selection:text-amber-900 dark:selection:text-amber-200 transition-colors">
      {/* Top Navbar */}
      <header className="relative border-b border-neutral-200 dark:border-neutral-800/80 backdrop-blur-md bg-white/80 dark:bg-neutral-950/60 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 md:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-bold text-base sm:text-lg text-neutral-900 dark:text-white">
            <span className="size-8 rounded-xl bg-amber-500 flex items-center justify-center text-neutral-950 shrink-0">
              <Zap className="size-5 fill-neutral-950" />
            </span>
            <span className="tracking-tight">LightWaste</span>
            <span className="hidden sm:inline-flex text-[10px] font-mono px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700/60 ml-1">
              IoT ITT569
            </span>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <div className="hidden sm:flex items-center gap-2">
              <Link href="/user">
                <Button variant="ghost" size="sm" className="text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800/60">
                  Portal Pengguna
                </Button>
              </Link>
              <Link href="/admin">
                <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-neutral-950 font-semibold shadow-sm shadow-amber-500/20">
                  Papan Pentadbir
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative flex-1 w-full max-w-6xl mx-auto px-4 md:px-8 py-8 sm:py-12 md:py-16 flex flex-col items-center text-center justify-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-neutral-900/80 border border-neutral-200 dark:border-neutral-800 text-[11px] sm:text-xs text-neutral-700 dark:text-neutral-300 mb-5 sm:mb-6 shadow-xs">
          <span className="size-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <span>Sistem Pengurusan Pencahayaan Pintar</span>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-neutral-900 dark:text-white max-w-3xl leading-tight">
          Hentikan Pembaziran Tenaga Bilik Kuliah dengan <span className="text-amber-500 dark:text-amber-400">LightWaste</span>
        </h1>

        <p className="mt-4 text-sm sm:text-base md:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed">
          Kawalan zon pencahayaan pintar secara berpusat untuk 4 bilik kuliah dan makmal. Disepadukan dengan perkakasan 4x Maker UNO, Gateway NodeMCU ESP8266, penderia LDR, dan pangkalan data awan Firebase.
        </p>

        {/* Dual CTA cards for Persona 1 (User) and Persona 2 (Admin) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 w-full max-w-3xl mt-8 sm:mt-10 text-left">
          {/* Persona 1: User */}
          <Link
            href="/user"
            className="group relative bg-white dark:bg-neutral-900/60 hover:bg-neutral-50 dark:hover:bg-neutral-900/90 active:scale-[0.99] border border-neutral-200 dark:border-neutral-800 hover:border-emerald-500/60 rounded-2xl p-5 sm:p-6 transition-all shadow-sm dark:shadow-xl hover:shadow-md flex items-center justify-between"
          >
            <div className="flex items-center gap-3.5 sm:gap-4">
              <div className="size-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <UserCheck className="size-6" />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                Portal Pengguna (User)
              </h2>
            </div>
            <ArrowRight className="size-5 text-neutral-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 group-hover:translate-x-1 transition-all shrink-0" />
          </Link>

          {/* Persona 2: Admin */}
          <Link
            href="/admin"
            className="group relative bg-white dark:bg-neutral-900/60 hover:bg-neutral-50 dark:hover:bg-neutral-900/90 active:scale-[0.99] border border-neutral-200 dark:border-neutral-800 hover:border-amber-500/60 rounded-2xl p-5 sm:p-6 transition-all shadow-sm dark:shadow-xl hover:shadow-md flex items-center justify-between"
          >
            <div className="flex items-center gap-3.5 sm:gap-4">
              <div className="size-11 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/40 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <ShieldCheck className="size-6" />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
                Papan Pentadbir (Admin)
              </h2>
            </div>
            <ArrowRight className="size-5 text-neutral-400 group-hover:text-amber-600 dark:group-hover:text-amber-400 group-hover:translate-x-1 transition-all shrink-0" />
          </Link>
        </div>

        {/* System Architecture Strip */}
        <div className="mt-10 sm:mt-14 w-full max-w-4xl bg-white dark:bg-neutral-900/30 border border-neutral-200 dark:border-neutral-800/80 rounded-2xl p-4 sm:p-5 shadow-xs">
          <div className="text-[11px] sm:text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400 font-semibold mb-3 flex items-center justify-center gap-2">
            <Layers className="size-4 text-neutral-500 dark:text-neutral-400" /> Aliran Seni Bina Sistem ITT569
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 text-[11px] sm:text-xs font-mono text-neutral-700 dark:text-neutral-300">
            <span className="px-2.5 sm:px-3 py-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800/70 border border-neutral-200 dark:border-neutral-700">4x Maker UNO (Bilik)</span>
            <span className="text-neutral-400 dark:text-neutral-500">&larr;I2C / Serial&rarr;</span>
            <span className="px-2.5 sm:px-3 py-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800/70 border border-neutral-200 dark:border-neutral-700">ESP8266 Gateway</span>
            <span className="text-neutral-400 dark:text-neutral-500">&larr;Wi-Fi&rarr;</span>
            <span className="px-2.5 sm:px-3 py-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800/70 border border-neutral-200 dark:border-neutral-700">Firebase RTDB</span>
            <span className="text-neutral-400 dark:text-neutral-500">&larr;&rarr;</span>
            <span className="px-2.5 sm:px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/50">Next.js 15 UI</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-200 dark:border-neutral-900 py-5 px-4 text-center text-xs text-neutral-500 dark:text-neutral-400">
        LightWaste &copy; 2026 &mdash; Projek Sistem Pengurusan Pencahayaan IoT Berasaskan ITT569.
      </footer>
    </div>
  );
}
