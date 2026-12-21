"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Power,
  PowerOff,
  Sun,
  ShieldCheck,
  Activity,
  Layers,
  Cpu,
  Zap,
  TrendingDown,
  Building,
  Lightbulb,
  LightbulbOff,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { LDR_BRIGHT_THRESHOLD, WATTS_PER_LIGHT, useRooms } from "@/lib/use-rooms";

export default function AdminDashboardPage() {
  const { rooms, logs, isConnected, toggleLight, setRoomAllLights, masterAllOverride } = useRooms();

  const handleToggleLight = async (roomId: string, lightId: string) => {
    await toggleLight(roomId, lightId, "ADMIN");
  };

  const handleRoomAll = async (roomId: string, targetStatus: "ON" | "OFF") => {
    await setRoomAllLights(roomId, targetStatus, "ADMIN");
  };

  const handleMasterAll = async (targetStatus: "ON" | "OFF") => {
    await masterAllOverride(targetStatus, "ADMIN");
  };

  const totalLights = rooms.reduce((acc, r) => acc + r.lights.length, 0);
  const activeLights = rooms.reduce(
    (acc, r) => acc + r.lights.filter((l) => l.status === "ON").length,
    0
  );
  const estimatedWatts = activeLights * WATTS_PER_LIGHT;
  const wasteAlertRooms = rooms.filter(
    (r) => r.ldrValue > LDR_BRIGHT_THRESHOLD && r.lights.some((l) => l.status === "ON")
  );

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 p-4 md:p-8 transition-colors">
      {/* Top Header */}
      <div className="max-w-7xl mx-auto flex flex-col gap-4 pb-5 sm:pb-6 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center justify-between gap-2">
          <Link href="/">
            <Button variant="outline" size="sm" className="bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white">
              <ArrowLeft className="size-4 mr-1" /> Portal Utama
            </Button>
          </Link>
          <ThemeToggle />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="size-5 sm:size-6 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span>Papan Pemuka Pentadbir</span>
            </h1>
            <p className="text-xs md:text-sm text-neutral-600 dark:text-neutral-400 mt-0.5">
              Pengawasan berpusat 4 Bilik (4x Maker UNO) &amp; Gateway ESP8266
            </p>
          </div>

          {/* Master Global Action Buttons */}
          <div className="grid grid-cols-2 sm:flex items-center gap-2.5 w-full md:w-auto">
            <Button
              onClick={() => void handleMasterAll("OFF")}
              className="bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800/80 text-red-700 dark:text-red-200 hover:bg-red-100 dark:hover:bg-red-900/80 text-xs md:text-sm gap-1.5 h-10 sm:h-9"
            >
              <PowerOff className="size-4 text-red-600 dark:text-red-400 shrink-0" />
              <span>Padam Semua</span>
            </Button>
            <Button
              onClick={() => void handleMasterAll("ON")}
              className="bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/80 text-amber-800 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/80 text-xs md:text-sm gap-1.5 h-10 sm:h-9"
            >
              <Power className="size-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>Buka Semua</span>
            </Button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto mt-5 sm:mt-6 space-y-5 sm:space-y-6">
        {/* Top Analytics Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 p-3.5 sm:p-4 rounded-xl shadow-xs">
            <div className="flex items-center justify-between text-neutral-600 dark:text-neutral-400 text-xs mb-1">
              <span>Jumlah Bilik</span>
              <Building className="size-4 text-neutral-500 dark:text-neutral-400" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">{rooms.length} Bilik</div>
            <div className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1">4x Maker UNO Nodes</div>
          </div>

          <div className="bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 p-3.5 sm:p-4 rounded-xl shadow-xs">
            <div className="flex items-center justify-between text-neutral-600 dark:text-neutral-400 text-xs mb-1">
              <span>Lampu Aktif</span>
              <Zap className="size-4 text-amber-500 dark:text-amber-400" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-amber-600 dark:text-amber-400">
              {activeLights} <span className="text-xs sm:text-sm font-normal text-neutral-500 dark:text-neutral-400">/ {totalLights} zon</span>
            </div>
            <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-1">Multi-zone status</div>
          </div>

          <div className="bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 p-3.5 sm:p-4 rounded-xl shadow-xs">
            <div className="flex items-center justify-between text-neutral-600 dark:text-neutral-400 text-xs mb-1">
              <span>Anggaran Kuasa</span>
              <TrendingDown className="size-4 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">{estimatedWatts} W</div>
            <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-1">
              {wasteAlertRooms.length > 0
                ? `${wasteAlertRooms.length} bilik terang masih bernyala`
                : "Tiada amaran pembaziran LDR"}
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 p-3.5 sm:p-4 rounded-xl shadow-xs">
            <div className="flex items-center justify-between text-neutral-600 dark:text-neutral-400 text-xs mb-1">
              <span>Firebase RTDB</span>
              <Cpu className="size-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div className={`text-lg sm:text-2xl font-bold flex items-center gap-2 ${isConnected ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"}`}>
              <span className={`size-2.5 rounded-full shrink-0 ${isConnected ? "bg-emerald-500 animate-ping" : "bg-amber-500 animate-pulse"}`} />
              <span className="truncate">{isConnected ? "Bersambung" : "Menyambung..."}</span>
            </div>
            <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-1">Real-time Cloud Sync</div>
          </div>
        </div>

        {/* Bento Grid: 4 Rooms */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
              <Layers className="size-4 text-emerald-600 dark:text-emerald-400" /> Bento Grid: Pengurusan 4 Bilik Kuliah
            </h2>
            <span className="text-xs text-neutral-500 dark:text-neutral-400">Susun atur Bento terpusat</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {rooms.map((room) => {
              const anyLightOn = room.lights.some((l) => l.status === "ON");
              const roomActiveCount = room.lights.filter((l) => l.status === "ON").length;
              const isBrightWaste = anyLightOn && room.ldrValue > LDR_BRIGHT_THRESHOLD;
              return (
                <div
                  key={room.id}
                  className="bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700/80 rounded-2xl p-5 shadow-sm dark:shadow-lg flex flex-col justify-between transition-all"
                >
                  {/* Card Header */}
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-neutral-200 dark:border-neutral-800">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700">
                            Maker UNO #{room.makerUnoId}
                          </span>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded ${
                              anyLightOn
                                ? "bg-amber-200/80 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300 border border-amber-400 dark:border-amber-800/40"
                                : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400"
                            }`}
                          >
                            {roomActiveCount} Lampu Hidup
                          </span>
                        </div>
                        <h3 className="font-bold text-neutral-900 dark:text-white text-base mt-1.5">{room.name}</h3>
                      </div>

                      {/* Room Master Toggles */}
                      <div className="grid grid-cols-2 sm:flex items-center gap-2 sm:gap-1.5 w-full sm:w-auto">
                        <Button
                          size="xs"
                          variant="outline"
                          onClick={() => void handleRoomAll(room.id, "OFF")}
                          className="bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-200 border-neutral-200 dark:border-neutral-700 text-xs h-8 sm:h-6"
                        >
                          Padam Bilik
                        </Button>
                        <Button
                          size="xs"
                          variant="outline"
                          onClick={() => void handleRoomAll(room.id, "ON")}
                          className="bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/50 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/40 text-xs h-8 sm:h-6"
                        >
                          Buka Bilik
                        </Button>
                      </div>
                    </div>

                    {/* Sensor Indicator */}
                    <div className="my-3 space-y-2">
                      <div className="flex items-center justify-between text-xs bg-neutral-100/80 dark:bg-neutral-950/60 p-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800/80">
                        <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
                          <Sun className="size-4 text-amber-500 dark:text-amber-400" />
                          <span>Bacaan Sensor LDR:</span>
                          <strong className="text-neutral-900 dark:text-white font-mono">{room.ldrValue}</strong>
                        </div>
                        <span className="text-[11px] text-neutral-500 dark:text-neutral-400 font-medium">
                          {room.ldrValue > LDR_BRIGHT_THRESHOLD ? "Keadaan Terang" : "Keadaan Redup/Gelap"}
                        </span>
                      </div>

                      {isBrightWaste && (
                        <div className="flex items-center gap-2 text-[11px] font-medium text-amber-900 dark:text-amber-300 bg-amber-100/80 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800/50 rounded-lg px-2.5 py-1.5">
                          <AlertTriangle className="size-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                          <span>
                            Amaran Automasi LDR: Cahaya bilik terang ({room.ldrValue} &gt; {LDR_BRIGHT_THRESHOLD}), tetapi {roomActiveCount} zon ({roomActiveCount * WATTS_PER_LIGHT} W) masih menyala.
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Individual Zone Lights inside Room */}
                    <div className="space-y-2 mt-3">
                      {room.lights.map((light) => {
                        const isOn = light.status === "ON";
                        return (
                          <button
                            key={light.id}
                            type="button"
                            aria-pressed={isOn}
                            onClick={() => void handleToggleLight(room.id, light.id)}
                            className={`w-full text-left p-3.5 sm:p-3 rounded-xl border flex items-center justify-between gap-2 text-xs transition-all cursor-pointer active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60 ${
                              isOn
                                ? "border-amber-500 dark:border-amber-600/40 bg-amber-200/80 dark:bg-amber-950/15 hover:bg-amber-300/80 dark:hover:bg-amber-950/25 hover:border-amber-600 dark:hover:border-amber-500 text-neutral-900 dark:text-white"
                                : "border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/30 hover:bg-neutral-100 dark:hover:bg-neutral-800/50 hover:border-neutral-300 dark:hover:border-neutral-700 text-neutral-600 dark:text-neutral-400"
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className={`size-2.5 rounded-full ${
                                  isOn ? "bg-amber-600 dark:bg-amber-400 shadow-sm shadow-amber-500/50" : "bg-neutral-400 dark:bg-neutral-600"
                                }`}
                              />
                              <div>
                                <div className="font-semibold text-neutral-900 dark:text-white">{light.name}</div>
                                <div className="text-[10px] text-neutral-600 dark:text-neutral-400 font-mono">{light.zone}</div>
                              </div>
                            </div>

                            <span
                              aria-label={light.status}
                              className={`p-1.5 rounded-lg border transition-all ${
                                isOn
                                  ? "bg-amber-300/90 dark:bg-amber-500/20 text-amber-900 dark:text-amber-300 border-amber-500 dark:border-amber-500/40 shadow-sm shadow-amber-500/20"
                                  : "bg-neutral-100 dark:bg-neutral-800/80 text-neutral-500 border-neutral-200 dark:border-neutral-700/80"
                              }`}
                            >
                              {isOn ? (
                                <Lightbulb className="size-4 text-amber-800 dark:text-amber-400 fill-amber-500/50 dark:fill-amber-400/40" />
                              ) : (
                                <LightbulbOff className="size-4 text-neutral-500" />
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-neutral-200 dark:border-neutral-800/80 flex items-center justify-between text-[11px] text-neutral-500 dark:text-neutral-400">
                    <span>Kemaskini: {room.lastUpdated}</span>
                    <span className="font-mono">I2C Addr: 0x0{room.makerUnoId}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Real-time System Audit Log Strip */}
        <div className="bg-white dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-4 shadow-xs">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
              <Activity className="size-4 text-emerald-600 dark:text-emerald-400" /> Log Aktiviti Perkakasan &amp; Arahan (Masa Nyata)
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700">
              {isConnected ? "Firebase /logs" : "Mod Tempatan"}
            </span>
          </div>
          <div className="font-mono text-xs text-neutral-700 dark:text-neutral-300 space-y-1.5 bg-neutral-100/80 dark:bg-neutral-950/80 p-3 rounded-lg border border-neutral-200 dark:border-neutral-800 max-h-48 overflow-y-auto">
            {logs.map((log) => (
              <div key={log.id} className="leading-relaxed flex flex-wrap items-baseline gap-1.5">
                <span className="text-emerald-600 dark:text-emerald-500">&gt;</span>
                <span className="text-neutral-500 dark:text-neutral-400">[{log.timeLabel}]</span>
                <span
                  className={`text-[10px] font-semibold px-1.5 py-0.2 rounded border ${
                    log.actor === "ADMIN"
                      ? "bg-indigo-100 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800/60"
                      : log.actor === "USER"
                      ? "bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/60"
                      : "bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border-neutral-300 dark:border-neutral-700"
                  }`}
                >
                  {log.actor}
                </span>
                <span className="font-semibold text-neutral-900 dark:text-white">{log.roomName}:</span>
                <span>{log.details}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
