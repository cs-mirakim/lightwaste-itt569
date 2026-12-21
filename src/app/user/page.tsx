"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Lightbulb,
  LightbulbOff,
  ChevronRight,
  Info,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { LDR_BRIGHT_THRESHOLD, useRooms } from "@/lib/use-rooms";

const RULES_OF_USAGE = [
  "Hidupkan hanya zon lampu yang benar-benar diperlukan.",
  "Manfaatkan cahaya semula jadi jika sensor LDR menunjukkan bilik terang.",
  "Padamkan semua zon lampu sebelum meninggalkan bilik kuliah.",
];

export default function UserPortalPage() {
  const { rooms, toggleLight } = useRooms();
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);

  const activeRoom = rooms.find((r) => r.id === selectedRoomId) ?? null;

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 p-4 md:p-8 flex flex-col items-center transition-colors">
      <div className="w-full max-w-2xl space-y-6">
        {/* Simple Header */}
        <header className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-neutral-800">
          {activeRoom ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedRoomId(null)}
              className="bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white"
            >
              <ArrowLeft className="size-4 mr-1" /> Semua Bilik
            </Button>
          ) : (
            <Link href="/">
              <Button
                variant="outline"
                size="sm"
                className="bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white"
              >
                <ArrowLeft className="size-4 mr-1" /> Utama
              </Button>
            </Link>
          )}

          <h1 className="text-base md:text-lg font-bold text-neutral-900 dark:text-white">
            {activeRoom ? activeRoom.name : "Pilih Bilik"}
          </h1>

          <ThemeToggle />
        </header>

        {/* View 1: 2x2 Room Grid */}
        {!activeRoom ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {rooms.map((room) => {
              const activeCount = room.lights.filter((l) => l.status === "ON").length;
              const anyOn = activeCount > 0;

              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => setSelectedRoomId(room.id)}
                  className={`group text-left p-4 sm:p-6 rounded-2xl border transition-all cursor-pointer active:scale-[0.98] flex flex-col justify-between min-h-44 sm:min-h-64 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60 ${
                    anyOn
                      ? "border-amber-400/70 dark:border-amber-500/40 bg-amber-50/70 dark:bg-amber-950/15 hover:bg-amber-100/70 dark:hover:bg-amber-950/25 hover:border-amber-500"
                      : "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 hover:bg-neutral-100/80 dark:hover:bg-neutral-900 hover:border-neutral-300 dark:hover:border-neutral-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`p-2 rounded-xl border ${
                        anyOn
                          ? "bg-amber-100 dark:bg-amber-500/20 border-amber-300 dark:border-amber-500/40 text-amber-600 dark:text-amber-400"
                          : "bg-neutral-100 dark:bg-neutral-800/80 border-neutral-200 dark:border-neutral-700/80 text-neutral-500"
                      }`}
                    >
                      {anyOn ? (
                        <Lightbulb className="size-5 fill-amber-400/40" />
                      ) : (
                        <LightbulbOff className="size-5" />
                      )}
                    </span>

                    <ChevronRight className="size-4 text-neutral-400 dark:text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                  </div>

                  <div className="mt-4">
                    <h2 className="text-base font-semibold text-neutral-900 dark:text-white">{room.name}</h2>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                      {anyOn
                        ? `${activeCount} / ${room.lights.length} lampu menyala`
                        : "Semua lampu padam"}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          /* View 2: Selected Room Lights */
          <div className="space-y-4">
            {/* Rules of Usage Card (ITT569 PRD requirement) */}
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 flex items-center gap-1.5">
                  <Info className="size-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  Peraturan Penggunaan (Rules of Usage)
                </h2>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700">
                  <Sun className="size-3.5 text-amber-500" />
                  LDR: {activeRoom.ldrValue}
                </span>
              </div>
              <ul className="space-y-1 text-xs text-neutral-600 dark:text-neutral-400 list-disc pl-5">
                {RULES_OF_USAGE.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
              {activeRoom.ldrValue > LDR_BRIGHT_THRESHOLD && (
                <p className="text-[11px] font-medium text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 rounded-lg px-2.5 py-1.5">
                  Cahaya semula jadi mencukupi ({activeRoom.ldrValue} &gt; {LDR_BRIGHT_THRESHOLD}). Pertimbangkan untuk memadam lampu yang tidak diperlukan.
                </p>
              )}
            </div>

            <p className="text-xs text-neutral-600 dark:text-neutral-400">
              Tekan mana-mana lampu di bawah untuk buka atau padam:
            </p>

            <div className="space-y-3">
              {activeRoom.lights.map((light) => {
                const isOn = light.status === "ON";

                return (
                  <button
                    key={light.id}
                    type="button"
                    aria-pressed={isOn}
                    onClick={() => void toggleLight(activeRoom.id, light.id, "USER")}
                    className={`w-full text-left p-4 rounded-2xl border flex items-center justify-between gap-3 transition-all cursor-pointer active:scale-[0.99] min-h-16 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60 ${
                      isOn
                        ? "border-amber-400/80 dark:border-amber-500/50 bg-amber-50/80 dark:bg-amber-950/20 hover:bg-amber-100/70 dark:hover:bg-amber-950/30 text-neutral-900 dark:text-white"
                        : "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 hover:bg-neutral-100/80 dark:hover:bg-neutral-900 hover:border-neutral-300 dark:hover:border-neutral-700 text-neutral-700 dark:text-neutral-300"
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-sm md:text-base text-neutral-900 dark:text-white">
                        {light.name}
                      </div>
                      <div className="text-xs text-neutral-600 dark:text-neutral-400 mt-0.5">
                        {isOn ? "Sedang menyala" : "Padam"}
                      </div>
                    </div>

                    <span
                      aria-label={light.status}
                      className={`p-2.5 rounded-xl border transition-all ${
                        isOn
                          ? "bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 border-amber-300 dark:border-amber-500/40 shadow-sm shadow-amber-500/20"
                          : "bg-neutral-100 dark:bg-neutral-800/80 text-neutral-500 border-neutral-200 dark:border-neutral-700/80"
                      }`}
                    >
                      {isOn ? (
                        <Lightbulb className="size-5 fill-amber-400/40" />
                      ) : (
                        <LightbulbOff className="size-5" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-center text-xs text-neutral-500 pt-4">
              Sila padamkan lampu apabila meninggalkan bilik.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
