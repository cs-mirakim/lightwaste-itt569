"use client";

import { useEffect, useState } from "react";
import { onValue, ref, update } from "firebase/database";
import { getRealtimeDb } from "@/lib/firebase";
import type { Light, RoomData } from "@/types";

export const DEFAULT_ROOMS: RoomData[] = [
  {
    id: "room-1",
    name: "Bilik 1: Lab Robotik",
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
    name: "Bilik 2: Bilik Kuliah 2",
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
    name: "Bilik 3: Studio IoT",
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
    name: "Bilik 4: Bilik Seminar 4",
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

function formatNowTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function useRooms() {
  const [rooms, setRooms] = useState<RoomData[]>(DEFAULT_ROOMS);
  const [isConnected, setIsConnected] = useState<boolean>(false);

  useEffect(() => {
    const db = getRealtimeDb();
    if (!db) return;

    const roomsRef = ref(db, "rooms");
    const unsubscribe = onValue(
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

    return () => unsubscribe();
  }, []);

  const toggleLight = async (roomId: string, lightId: string) => {
    const targetRoom = rooms.find((r) => r.id === roomId);
    if (!targetRoom) return;

    const lightIndex = targetRoom.lights.findIndex((l) => l.id === lightId);
    if (lightIndex === -1) return;

    const nextStatus: "ON" | "OFF" =
      targetRoom.lights[lightIndex].status === "ON" ? "OFF" : "ON";
    const nowLabel = formatNowTime();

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
      return;
    }

    await update(ref(db, "rooms"), {
      [`${roomId}/lights/${lightIndex}/status`]: nextStatus,
      [`${roomId}/lastUpdated`]: nowLabel,
    });
  };

  const setRoomAllLights = async (roomId: string, targetStatus: "ON" | "OFF") => {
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
      return;
    }

    const updates: Record<string, string> = {
      [`${roomId}/lastUpdated`]: nowLabel,
    };
    targetRoom.lights.forEach((_, idx) => {
      updates[`${roomId}/lights/${idx}/status`] = targetStatus;
    });

    await update(ref(db, "rooms"), updates);
  };

  const masterAllOverride = async (targetStatus: "ON" | "OFF") => {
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
  };

  return {
    rooms,
    isConnected,
    toggleLight,
    setRoomAllLights,
    masterAllOverride,
  };
}
