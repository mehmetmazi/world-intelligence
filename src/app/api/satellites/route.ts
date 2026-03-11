import { NextResponse } from "next/server";

const CELESTRAK_URL =
  "https://celestrak.org/NORAD/elements/gp.php?GROUP=stations&FORMAT=tle";

export async function GET() {
  try {
    const res = await fetch(CELESTRAK_URL, { next: { revalidate: 3600 } });

    if (!res.ok) {
      throw new Error(`CelesTrak returned ${res.status}`);
    }

    const text = await res.text();
    const lines = text.trim().split("\n");
    const satellites: { name: string; tle1: string; tle2: string }[] = [];

    for (let i = 0; i < lines.length - 2; i += 3) {
      satellites.push({
        name: lines[i].trim(),
        tle1: lines[i + 1].trim(),
        tle2: lines[i + 2].trim(),
      });
    }

    return NextResponse.json({
      count: satellites.length,
      data: satellites,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message, data: [] }, { status: 502 });
  }
}
