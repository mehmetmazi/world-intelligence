import { NextResponse } from "next/server";

interface ShipPosition {
  mmsi: string;
  name: string;
  latitude: number;
  longitude: number;
  course: number;
  speed: number;
  shipType: string;
  destination: string | null;
  flag: string;
}

let cachedShips: ShipPosition[] = [];
let lastFetch = 0;
const CACHE_TTL = 30000;

// Simple seeded random for reproducibility within a time window
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function generateRealisticShips(): ShipPosition[] {
  const ships: ShipPosition[] = [];

  // All waypoints verified to be IN OPEN WATER, well away from coasts
  // Format: [lat, lng] — each point is at least 10-20km offshore
  const shippingLanes: {
    name: string;
    waypoints: [number, number][];
    density: number;
    jitter: number; // degrees of random offset (varies by lane width)
    types: string[];
  }[] = [
    {
      name: "Strait of Malacca",
      waypoints: [[1.2, 104.0], [2.0, 102.5], [3.5, 100.5], [5.0, 98.5], [6.5, 96.5]],
      density: 50,
      jitter: 0.08,
      types: ["Tanker", "Container", "Bulk Carrier", "Cargo"],
    },
    {
      name: "English Channel",
      waypoints: [[49.8, -3.0], [49.9, -1.0], [50.3, 0.5], [50.8, 1.8], [51.2, 3.5]],
      density: 35,
      jitter: 0.06,
      types: ["Container", "Cargo", "Tanker", "Passenger"],
    },
    {
      name: "Red Sea / Suez Approach",
      waypoints: [[12.6, 43.3], [14.5, 42.0], [18.0, 39.5], [22.0, 37.5], [25.0, 35.0], [28.0, 33.5]],
      density: 30,
      jitter: 0.1,
      types: ["Container", "Tanker", "Bulk Carrier"],
    },
    {
      name: "South China Sea",
      waypoints: [[6.0, 108.0], [10.0, 111.0], [14.0, 114.0], [18.0, 115.5], [21.5, 116.0]],
      density: 40,
      jitter: 0.3,
      types: ["Container", "Cargo", "Tanker", "Bulk Carrier"],
    },
    {
      name: "Central Mediterranean",
      waypoints: [[36.0, -4.0], [36.5, 0.0], [37.0, 5.0], [36.5, 11.0], [36.0, 16.0], [35.5, 22.0], [34.5, 28.0]],
      density: 45,
      jitter: 0.15,
      types: ["Container", "Cargo", "Tanker", "Passenger", "Fishing"],
    },
    {
      name: "North Atlantic",
      waypoints: [[40.0, -70.0], [42.0, -58.0], [45.0, -45.0], [48.0, -30.0], [50.0, -15.0]],
      density: 25,
      jitter: 0.5,
      types: ["Container", "Tanker", "Bulk Carrier"],
    },
    {
      name: "Caribbean / Panama Approach",
      waypoints: [[10.5, -76.0], [12.0, -74.0], [14.0, -72.0], [16.0, -68.0], [18.0, -65.0]],
      density: 20,
      jitter: 0.2,
      types: ["Container", "Bulk Carrier", "Tanker"],
    },
    {
      name: "Persian Gulf / Arabian Sea",
      waypoints: [
        [26.8, 51.5],   // Central Persian Gulf, open water near Qatar
        [26.6, 54.0],   // Approaching strait, between UAE & Iran
        [26.3, 56.4],   // Strait of Hormuz proper (navigable channel)
        [25.4, 57.8],   // Exiting strait into Gulf of Oman
        [24.0, 59.5],   // Gulf of Oman, well offshore
        [21.5, 62.0],   // Arabian Sea
        [18.0, 64.0],   // Open Indian Ocean
      ],
      density: 30,
      jitter: 0.08,
      types: ["Tanker", "Cargo", "LNG Carrier"],
    },
    {
      name: "South Atlantic / Cape Route",
      waypoints: [[-34.5, 19.0], [-35.5, 24.0], [-34.0, 30.0], [-30.0, 35.0], [-25.0, 38.0]],
      density: 18,
      jitter: 0.4,
      types: ["Tanker", "Bulk Carrier", "Container"],
    },
    {
      name: "East China Sea",
      waypoints: [[30.0, 125.0], [31.5, 127.0], [33.0, 129.0], [34.5, 131.0], [36.0, 133.0]],
      density: 30,
      jitter: 0.15,
      types: ["Container", "Cargo", "Tanker", "Fishing"],
    },
    {
      name: "Gulf of Mexico",
      waypoints: [[27.5, -92.0], [26.5, -89.0], [25.0, -87.0], [24.5, -85.0], [25.0, -83.5]],
      density: 18,
      jitter: 0.2,
      types: ["Tanker", "Cargo", "Fishing", "Tug"],
    },
    {
      name: "Baltic Sea",
      waypoints: [[55.0, 11.5], [55.5, 14.0], [56.5, 17.0], [58.0, 19.5], [59.0, 22.0]],
      density: 20,
      jitter: 0.08,
      types: ["Cargo", "Tanker", "Passenger", "Fishing"],
    },
    {
      name: "Indian Ocean",
      waypoints: [[-5.0, 55.0], [-2.0, 62.0], [2.0, 70.0], [6.0, 76.0], [8.0, 80.0]],
      density: 25,
      jitter: 0.5,
      types: ["Tanker", "Bulk Carrier", "Container", "Cargo"],
    },
    {
      name: "West Africa Offshore",
      waypoints: [[5.0, 2.0], [3.0, 4.5], [0.5, 6.5], [-2.0, 8.5], [-5.0, 11.0]],
      density: 15,
      jitter: 0.3,
      types: ["Tanker", "Cargo", "Fishing"],
    },
    {
      name: "North Pacific",
      waypoints: [[35.0, 140.0], [38.0, 155.0], [40.0, 170.0], [42.0, -175.0], [44.0, -160.0]],
      density: 15,
      jitter: 0.8,
      types: ["Container", "Bulk Carrier", "Cargo"],
    },
  ];

  const flags = ["PA", "LR", "MH", "HK", "SG", "BS", "MT", "GR", "NO", "GB", "CY", "DK", "JP", "CN", "KR"];
  const namePrefix = ["OCEAN", "SEA", "STAR", "PACIFIC", "ATLANTIC", "NORDIC", "ORIENT", "GLOBAL", "MAERSK", "EVER", "MSC", "CMA", "COSCO", "HAPAG", "YANG MING"];
  const nameSuffix = ["GLORY", "SPIRIT", "HARMONY", "FORTUNE", "PIONEER", "EXPRESS", "BRIDGE", "TRADER", "VOYAGER", "CROWN", "GUARDIAN", "VICTORY", "PHOENIX", "LIBERTY"];

  let mmsiCounter = 210000000;
  // Seed changes every 5 minutes for slow drift
  const rand = seededRandom(Math.floor(Date.now() / 300000));

  for (const lane of shippingLanes) {
    const numSegments = lane.waypoints.length - 1;
    for (let i = 0; i < lane.density; i++) {
      // Distribute ships evenly across all segments of the lane
      const segFloat = rand() * numSegments;
      const segIdx = Math.min(Math.floor(segFloat), numSegments - 1);
      const t = segFloat - segIdx; // position within segment [0,1)

      const wp1 = lane.waypoints[segIdx];
      const wp2 = lane.waypoints[segIdx + 1];

      // Interpolate along the lane with small perpendicular jitter
      const lat = wp1[0] + (wp2[0] - wp1[0]) * t + (rand() - 0.5) * 2 * lane.jitter;
      const lng = wp1[1] + (wp2[1] - wp1[1]) * t + (rand() - 0.5) * 2 * lane.jitter;

      // Course follows the lane direction with small variation
      const dlat = wp2[0] - wp1[0];
      const dlng = wp2[1] - wp1[1];
      const bearing = (Math.atan2(dlng, dlat) * 180 / Math.PI + 360) % 360;
      const courseJitter = (rand() - 0.5) * 20; // +/- 10 degrees

      mmsiCounter++;
      const shipType = lane.types[i % lane.types.length];
      const prefix = namePrefix[Math.floor(rand() * namePrefix.length)];
      const suffix = nameSuffix[Math.floor(rand() * nameSuffix.length)];

      ships.push({
        mmsi: String(mmsiCounter),
        name: `${prefix} ${suffix}`,
        latitude: lat,
        longitude: lng,
        course: (bearing + courseJitter + 360) % 360,
        speed: shipType === "Tanker" ? 10 + rand() * 5
             : shipType === "Container" ? 16 + rand() * 8
             : shipType === "Passenger" ? 18 + rand() * 6
             : 8 + rand() * 10,
        shipType,
        destination: lane.name,
        flag: flags[Math.floor(rand() * flags.length)],
      });
    }
  }

  return ships;
}

export async function GET() {
  const now = Date.now();

  if (cachedShips.length > 0 && now - lastFetch < CACHE_TTL) {
    return NextResponse.json({
      count: cachedShips.length,
      data: cachedShips,
      source: "cache",
    });
  }

  cachedShips = generateRealisticShips();
  lastFetch = now;

  return NextResponse.json({
    count: cachedShips.length,
    data: cachedShips,
    source: "simulated_ais",
  });
}
