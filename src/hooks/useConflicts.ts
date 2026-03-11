"use client";

import { useEffect } from "react";
import { useStore } from "@/store";
import type { ConflictEntity } from "@/store/types";

// Sample conflict/event data based on typical ACLED patterns
function generateSampleConflicts(): ConflictEntity[] {
  const events: ConflictEntity[] = [];
  const regions = [
    {
      country: "Ukraine",
      latRange: [47, 51],
      lngRange: [32, 40],
      count: 30,
      types: ["Battles", "Explosions/Remote violence", "Strategic developments"],
    },
    {
      country: "Syria",
      latRange: [33, 37],
      lngRange: [36, 42],
      count: 15,
      types: ["Battles", "Explosions/Remote violence"],
    },
    {
      country: "Sudan",
      latRange: [10, 19],
      lngRange: [25, 35],
      count: 20,
      types: ["Battles", "Violence against civilians"],
    },
    {
      country: "Myanmar",
      latRange: [16, 25],
      lngRange: [94, 100],
      count: 15,
      types: ["Battles", "Violence against civilians", "Protests"],
    },
    {
      country: "DR Congo",
      latRange: [-5, 4],
      lngRange: [25, 31],
      count: 18,
      types: ["Battles", "Violence against civilians"],
    },
    {
      country: "Somalia",
      latRange: [0, 10],
      lngRange: [42, 50],
      count: 12,
      types: ["Battles", "Explosions/Remote violence"],
    },
    {
      country: "Nigeria",
      latRange: [6, 13],
      lngRange: [3, 14],
      count: 12,
      types: ["Battles", "Violence against civilians", "Riots"],
    },
    {
      country: "Yemen",
      latRange: [13, 17],
      lngRange: [43, 50],
      count: 10,
      types: ["Battles", "Explosions/Remote violence"],
    },
  ];

  let id = 1;
  const today = new Date();

  for (const region of regions) {
    for (let i = 0; i < region.count; i++) {
      const daysAgo = Math.floor(Math.random() * 7);
      const eventDate = new Date(today);
      eventDate.setDate(eventDate.getDate() - daysAgo);

      events.push({
        id: String(id++),
        eventType:
          region.types[Math.floor(Math.random() * region.types.length)],
        eventDate: eventDate.toISOString().split("T")[0],
        country: region.country,
        location: `${region.country} - Region ${Math.floor(Math.random() * 10) + 1}`,
        latitude:
          region.latRange[0] +
          Math.random() * (region.latRange[1] - region.latRange[0]),
        longitude:
          region.lngRange[0] +
          Math.random() * (region.lngRange[1] - region.lngRange[0]),
        fatalities: Math.floor(Math.random() * 20),
        notes: `${region.types[0]} reported in ${region.country}`,
      });
    }
  }
  return events;
}

export function useConflicts() {
  const setConflicts = useStore((s) => s.setConflicts);

  useEffect(() => {
    const conflicts = generateSampleConflicts();
    setConflicts(conflicts);
  }, [setConflicts]);
}
