import { NextResponse } from "next/server";

const USGS_URL =
  "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson";

export async function GET() {
  try {
    const res = await fetch(USGS_URL, { next: { revalidate: 60 } });

    if (!res.ok) {
      throw new Error(`USGS returned ${res.status}`);
    }

    const data = await res.json();

    const earthquakes = (data.features || []).map(
      (f: {
        id: string;
        properties: {
          mag: number;
          place: string;
          time: number;
          tsunami: number;
        };
        geometry: { coordinates: number[] };
      }) => ({
        id: f.id,
        magnitude: f.properties.mag,
        place: f.properties.place,
        time: f.properties.time,
        tsunami: f.properties.tsunami === 1,
        longitude: f.geometry.coordinates[0],
        latitude: f.geometry.coordinates[1],
        depth: f.geometry.coordinates[2],
      })
    );

    return NextResponse.json({
      count: earthquakes.length,
      data: earthquakes,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message, data: [] }, { status: 502 });
  }
}
