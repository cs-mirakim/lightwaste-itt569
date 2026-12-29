"use client";

import { useEffect, useState } from "react";
import { limitToLast, onValue, push, query, ref, update } from "firebase/database";
import { getRealtimeDb } from "@/lib/firebase";
import type { ActivityLog, ActorRole, Light, RoomData } from "@/types";

export const LDR_BRIGHT_THRESHOLD = 500;
export const WATTS_PER_LIGHT = 36;
const MAX_LOGS = 25;

const INITIAL_LOGS: ActivityLog[] = [
  {
    id: "init-1",
    timestamp: 0,
    timeLabel: "--:--:--",
    actor: "SYSTEM",
    roomId: "all",
    roomName: "Sistem",
    action: "INIT",
    details: "LightWaste dimulakan. Menunggu penyegerakan Firebase RTDB & Gateway ESP8266.",
  },
];

export const DEFAULT_ROOMS: RoomData[] = [
  {
    id: "room-1",
    name: "Bilik 1",
    makerUnoId: 1,
    ldrValue: 420,
    isOccupied: true,
    lastUpdated: "Baru sahaja",
    lights: [
      { id: "r1-l1", name: "Hadapan (Papan Putih)", status: "ON", zone: "Zone A" },
      { id: "r1-l2", name: "Meja Pelajar Kiri", status: "OFF", zone: "Zone B" },
      { id: "r1-l3", name: "Meja Pelajar Kanan", status: "OFF", zone: "Zone C" },
      { id: "r1-l4", name: "Zon Belakang", status: "OFF", zone: "Zone D" },
    ],
  },
  {
    id: "room-2",
    name: "Bilik 2",
    makerUnoId: 2,
    ldrValue: 780,
    isOccupied: false,
    lastUpdated: "Baru sahaja",
    lights: [
      { id: "r2-l1", name: "Barisan Hadapan Kiri", status: "OFF", zone: "Zone A" },
      { id: "r2-l2", name: "Barisan Hadapan Kanan", status: "OFF", zone: "Zone B" },
      { id: "r2-l3", name: "Barisan Tengah", status: "OFF", zone: "Zone C" },
      { id: "r2-l4", name: "Barisan Belakang", status: "OFF", zone: "Zone D" },
    ],
  },
  {
    id: "room-3",
    name: "Bilik 3",
    makerUnoId: 3,
    ldrValue: 310,
    isOccupied: true,
    lastUpdated: "Baru sahaja",
    lights: [
      { id: "r3-l1", name: "Meja Kerja Utama", status: "ON", zone: "Zone A" },
      { id: "r3-l2", name: "Zon Ujian Perkakasan", status: "ON", zone: "Zone B" },
      { id: "r3-l3", name: "Stesen Soldering", status: "OFF", zone: "Zone C" },
      { id: "r3-l4", name: "Rak Komponen", status: "OFF", zone: "Zone D" },
    ],
  },
  {
    id: "room-4",
    name: "Bilik 4",
    makerUnoId: 4,
    ldrValue: 650,
    isOccupied: false,
    lastUpdated: "Baru sahaja",
    lights: [
      { id: "r4-l1", name: "Pentas Seminar", status: "OFF", zone: "Zone A" },
      { id: "r4-l2", name: "Tempat Duduk Kiri", status: "OFF", zone: "Zone B" },
      { id: "r4-l3", name: "Tempat Duduk Kanan", status: "OFF", zone: "Zone C" },
      { id: "r4-l4", name: "Pintu Masuk", status: "OFF", zone: "Zone D" },
    ],
  },
];

function normalizeLights(rawLights: unknown): Light[] {
  if (!rawLights) return [];
  const list = Array.isArray(rawLights)
    ? rawLights
    : Object.values(rawLights as Record<string, unknown>);

  return list
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
    .map((item, idx) => ({
      id: typeof item.id === "string" ? item.id : `light-${idx}`,
      name: typeof item.name === "string" ? item.name : `Zon ${idx + 1}`,
      status: item.status === "ON" ? "ON" : "OFF",
      zone: typeof item.zone === "string" ? item.zone : `Zone ${String.fromCharCode(65 + idx)}`,
    }));
}

function normalizeRooms(raw: unknown): RoomData[] {
  if (!raw || typeof raw !== "object") return DEFAULT_ROOMS;

  const entries = Object.entries(raw as Record<string, unknown>);
  if (entries.length === 0) return DEFAULT_ROOMS;

  return entries
    .map(([key, value]) => {
      if (!value || typeof value !== "object") return null;
      const item = value as Record<string, unknown>;
      return {
        id: typeof item.id === "string" ? item.id : key,
        name: typeof item.name === "string" ? item.name : key,
        makerUnoId: typeof item.makerUnoId === "number" ? item.makerUnoId : 1,
        ldrValue: typeof item.ldrValue === "number" ? item.ldrValue : 0,
        isOccupied: Boolean(item.isOccupied),
        lastUpdated: typeof item.lastUpdated === "string" ? item.lastUpdated : "Baru sahaja",
        lights: normalizeLights(item.lights),
      } satisfies RoomData;
    })
    .filter((r): r is RoomData => r !== null)
    .sort((a, b) => a.makerUnoId - b.makerUnoId);
}

function normalizeLogs(raw: unknown): ActivityLog[] {
  if (!raw || typeof raw !== "object") return INITIAL_LOGS;

  const entries = Object.entries(raw as Record<string, unknown>);
  if (entries.length === 0) return INITIAL_LOGS;

  const validActors: ActorRole[] = ["USER", "ADMIN", "SYSTEM"];

  return entries
    .map(([key, value]) => {
      if (!value || typeof value !== "object") return null;
      const item = value as Record<string, unknown>;
      const rawActor = typeof item.actor === "string" ? item.actor : "SYSTEM";
      const actor: ActorRole = validActors.includes(rawActor as ActorRole)
        ? (rawActor as ActorRole)
        : "SYSTEM";

      return {
        id: key,
        timestamp: typeof item.timestamp === "number" ? item.timestamp : 0,
        timeLabel: typeof item.timeLabel === "string" ? item.timeLabel : "--:--:--",
        actor,
        roomId: typeof item.roomId === "string" ? item.roomId : "all",
        roomName: typeof item.roomName === "string" ? item.roomName : "Sistem",
        action: typeof item.action === "string" ? item.action : "EVENT",
        details: typeof item.details === "string" ? item.details : "",
      } satisfies ActivityLog;
    })
    .filter((entry): entry is ActivityLog => entry !== null)
    .sort((a, b) => b.timestamp - a.timestamp);
}

function formatNowTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function isValidStatus(value: unknown): value is "ON" | "OFF" {
  return value === "ON" || value === "OFF";
}

export function useRooms() {
  const [rooms, setRooms] = useState<RoomData[]>(DEFAULT_ROOMS);
  const [logs, setLogs] = useState<ActivityLog[]>(INITIAL_LOGS);
  const [isConnected, setIsConnected] = useState<boolean>(false);

  useEffect(() => {
    const db = getRealtimeDb();
    if (!db) return;

    const roomsRef = ref(db, "rooms");
    const unsubscribeRooms = onValue(
      roomsRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setRooms(normalizeRooms(snapshot.val()));
        }
        setIsConnected(true);
      },
      () => {
        setIsConnected(false);
      }
    );

    const logsQuery = query(ref(db, "logs"), limitToLast(MAX_LOGS));
    const unsubscribeLogs = onValue(
      logsQuery,
      (snapshot) => {
        if (snapshot.exists()) {
          setLogs(normalizeLogs(snapshot.val()));
        }
      },
      () => {
        // Keep last visible logs if listener encounters a temporary permission/network error
      }
    );

    return () => {
      unsubscribeRooms();
      unsubscribeLogs();
    };
  }, []);

  const recordLog = async (
    actor: ActorRole,
    roomId: string,
    roomName: string,
    action: string,
    details: string
  ) => {
    const entry = {
      timestamp: Date.now(),
      timeLabel: formatNowTime(),
      actor,
      roomId: roomId.slice(0, 32),
      roomName: roomName.slice(0, 64),
      action: action.slice(0, 32),
      details: details.slice(0, 180),
    };

    const db = getRealtimeDb();
    if (!db) {
      setLogs((prev) => [{ id: `local-${entry.timestamp}`, ...entry }, ...prev].slice(0, MAX_LOGS));
      return;
    }

    try {
      await push(ref(db, "logs"), entry);
    } catch {
      // Keep UI responsive and show entry locally if Firebase /logs rules are not published yet
      setLogs((prev) => [{ id: `local-${entry.timestamp}`, ...entry }, ...prev].slice(0, MAX_LOGS));
    }
  };

  const toggleLight = async (
    roomId: string,
    lightId: string,
    actor: ActorRole = "USER"
  ) => {
    const targetRoom = rooms.find((r) => r.id === roomId);
    if (!targetRoom) return;

    const lightIndex = targetRoom.lights.findIndex((l) => l.id === lightId);
    if (lightIndex === -1) return;

    const targetLight = targetRoom.lights[lightIndex];
    const nextStatus: "ON" | "OFF" = targetLight.status === "ON" ? "OFF" : "ON";
    const nowLabel = formatNowTime();
    const isBrightWaste = nextStatus === "ON" && targetRoom.ldrValue > LDR_BRIGHT_THRESHOLD;

    const db = getRealtimeDb();
    if (!db) {
      setRooms((prev) =>
        prev.map((room) =>
          room.id === roomId
            ? {
                ...room,
                lastUpdated: nowLabel,
                lights: room.lights.map((l) =>
                  l.id === lightId ? { ...l, status: nextStatus } : l
                ),
              }
            : room
        )
      );
      await recordLog(
        actor,
        targetRoom.id,
        targetRoom.name,
        `TOGGLE_${nextStatus}`,
        `${targetLight.name} (${targetLight.zone}) -> ${nextStatus}${
          isBrightWaste ? " [Amaran LDR: Bilik terang]" : ""
        }`
      );
      return;
    }

    await update(ref(db, "rooms"), {
      [`${roomId}/lights/${lightIndex}/status`]: nextStatus,
      [`${roomId}/lastUpdated`]: nowLabel,
    });
    await recordLog(
      actor,
      targetRoom.id,
      targetRoom.name,
      `TOGGLE_${nextStatus}`,
      `${targetLight.name} (${targetLight.zone}) -> ${nextStatus}${
        isBrightWaste ? " [Amaran LDR: Bilik terang]" : ""
      }`
    );
  };

  const setRoomAllLights = async (
    roomId: string,
    targetStatus: "ON" | "OFF",
    actor: ActorRole = "ADMIN"
  ) => {
    if (!isValidStatus(targetStatus)) return;
    const targetRoom = rooms.find((r) => r.id === roomId);
    if (!targetRoom) return;
    const nowLabel = formatNowTime();

    const db = getRealtimeDb();
    if (!db) {
      setRooms((prev) =>
        prev.map((room) =>
          room.id === roomId
            ? {
                ...room,
                lastUpdated: nowLabel,
                lights: room.lights.map((l) => ({ ...l, status: targetStatus })),
              }
            : room
        )
      );
      await recordLog(
        actor,
        targetRoom.id,
        targetRoom.name,
        `ROOM_ALL_${targetStatus}`,
        `Semua ${targetRoom.lights.length} zon lampu di ${targetRoom.name} diset ke ${targetStatus}`
      );
      return;
    }

    const updates: Record<string, string> = {
      [`${roomId}/lastUpdated`]: nowLabel,
    };
    targetRoom.lights.forEach((_, idx) => {
      updates[`${roomId}/lights/${idx}/status`] = targetStatus;
    });

    await update(ref(db, "rooms"), updates);
    await recordLog(
      actor,
      targetRoom.id,
      targetRoom.name,
      `ROOM_ALL_${targetStatus}`,
      `Semua ${targetRoom.lights.length} zon lampu di ${targetRoom.name} diset ke ${targetStatus}`
    );
  };

  const masterAllOverride = async (
    targetStatus: "ON" | "OFF",
    actor: ActorRole = "ADMIN"
  ) => {
    if (!isValidStatus(targetStatus)) return;
    const nowLabel = formatNowTime();

    const db = getRealtimeDb();
    if (!db) {
      setRooms((prev) =>
        prev.map((room) => ({
          ...room,
          lastUpdated: nowLabel,
          lights: room.lights.map((l) => ({ ...l, status: targetStatus })),
        }))
      );
      await recordLog(
        actor,
        "all",
        "Semua Bilik",
        `MASTER_${targetStatus}`,
        `Master Override: Semua ${rooms.length} bilik diset ke ${targetStatus}`
      );
      return;
    }

    const updates: Record<string, string> = {};
    rooms.forEach((room) => {
      updates[`${room.id}/lastUpdated`] = nowLabel;
      room.lights.forEach((_, idx) => {
        updates[`${room.id}/lights/${idx}/status`] = targetStatus;
      });
    });

    await update(ref(db, "rooms"), updates);
    await recordLog(
      actor,
      "all",
      "Semua Bilik",
      `MASTER_${targetStatus}`,
      `Master Override: Semua ${rooms.length} bilik diset ke ${targetStatus}`
    );
  };

  return {
    rooms,
    logs,
    isConnected,
    toggleLight,
    setRoomAllLights,
    masterAllOverride,
  };
}
