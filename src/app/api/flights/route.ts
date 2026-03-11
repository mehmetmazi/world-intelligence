import { NextResponse } from "next/server";

const OPENSKY_URL = "https://opensky-network.org/api/states/all";

export async function GET() {
  try {
    const res = await fetch(OPENSKY_URL, { next: { revalidate: 10 } });

    if (!res.ok) {
      throw new Error(`OpenSky returned ${res.status}`);
    }

    const data = await res.json();

    const flights = (data.states || [])
      .filter((s: unknown[]) => s[5] !== null && s[6] !== null)
      .map((s: unknown[]) => ({
        icao24: s[0] as string,
        callsign: ((s[1] as string) || "").trim() || null,
        originCountry: s[2] as string,
        longitude: s[5] as number,
        latitude: s[6] as number,
        altitude: (s[7] as number) || (s[13] as number) || 0,
        velocity: (s[9] as number) || 0,
        heading: (s[10] as number) || 0,
        verticalRate: (s[11] as number) || 0,
        onGround: s[8] as boolean,
        squawk: (s[14] as string) || null,
      }));

    return NextResponse.json({
      timestamp: data.time,
      count: flights.length,
      data: flights,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message, data: [] }, { status: 502 });
  }
}
