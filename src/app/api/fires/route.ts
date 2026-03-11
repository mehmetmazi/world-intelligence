import { NextResponse } from "next/server";

// NASA FIRMS active fire data - MODIS last 24h
// Using the open CSV endpoint (no key needed for this summary)
const FIRMS_URL =
  "https://firms.modaps.eosdis.nasa.gov/api/area/csv/FIRMS_MAP_KEY/MODIS_NRT/world/1";

// Fallback: use sample fire data if FIRMS requires key
function generateSampleFires() {
  // Global hotspots - realistic fire distribution
  const regions = [
    { lat: [-10, 5], lng: [15, 35], count: 80 }, // Central Africa
    { lat: [-20, -5], lng: [-60, -40], count: 60 }, // Amazon
    { lat: [50, 65], lng: [80, 140], count: 40 }, // Siberia
    { lat: [-35, -20], lng: [115, 150], count: 30 }, // Australia
    { lat: [5, 20], lng: [95, 110], count: 25 }, // SE Asia
    { lat: [30, 45], lng: [-125, -115], count: 20 }, // US West
    { lat: [35, 42], lng: [-10, 5], count: 15 }, // Mediterranean
  ];

  const fires: {
    latitude: number;
    longitude: number;
    brightness: number;
    confidence: string;
    acqDate: string;
    acqTime: string;
    satellite: string;
  }[] = [];

  for (const region of regions) {
    for (let i = 0; i < region.count; i++) {
      fires.push({
        latitude:
          region.lat[0] + Math.random() * (region.lat[1] - region.lat[0]),
        longitude:
          region.lng[0] + Math.random() * (region.lng[1] - region.lng[0]),
        brightness: 300 + Math.random() * 150,
        confidence: ["low", "nominal", "high"][Math.floor(Math.random() * 3)],
        acqDate: new Date().toISOString().split("T")[0],
        acqTime: String(Math.floor(Math.random() * 2400)).padStart(4, "0"),
        satellite: Math.random() > 0.5 ? "Terra" : "Aqua",
      });
    }
  }

  return fires;
}

export async function GET() {
  try {
    // Try FIRMS API first
    const mapKey = process.env.FIRMS_MAP_KEY;
    if (mapKey) {
      const url = FIRMS_URL.replace("FIRMS_MAP_KEY", mapKey);
      const res = await fetch(url, { next: { revalidate: 300 } });
      if (res.ok) {
        const csv = await res.text();
        const lines = csv.trim().split("\n");
        const headers = lines[0].split(",");
        const latIdx = headers.indexOf("latitude");
        const lngIdx = headers.indexOf("longitude");
        const briIdx = headers.indexOf("brightness");
        const conIdx = headers.indexOf("confidence");
        const dateIdx = headers.indexOf("acq_date");
        const timeIdx = headers.indexOf("acq_time");
        const satIdx = headers.indexOf("satellite");

        const fires = lines.slice(1).map((line) => {
          const cols = line.split(",");
          return {
            latitude: parseFloat(cols[latIdx]),
            longitude: parseFloat(cols[lngIdx]),
            brightness: parseFloat(cols[briIdx]),
            confidence: cols[conIdx],
            acqDate: cols[dateIdx],
            acqTime: cols[timeIdx],
            satellite: cols[satIdx],
          };
        });

        return NextResponse.json({ count: fires.length, data: fires });
      }
    }

    // Fallback to sample data
    const fires = generateSampleFires();
    return NextResponse.json({
      count: fires.length,
      data: fires,
      source: "sample",
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message, data: [] }, { status: 502 });
  }
}
