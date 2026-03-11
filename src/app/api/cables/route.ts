import { NextResponse } from "next/server";

const CABLES_URL =
  "https://raw.githubusercontent.com/telegeography/www.submarinecablemap.com/master/web/public/api/v3/cable/cable-geo.json";

let cachedData: unknown = null;

export async function GET() {
  try {
    if (cachedData) {
      return NextResponse.json(cachedData);
    }

    const res = await fetch(CABLES_URL, { next: { revalidate: 86400 } });

    if (!res.ok) {
      throw new Error(`Cable data returned ${res.status}`);
    }

    const data = await res.json();
    cachedData = data;

    return NextResponse.json(data);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: message, type: "FeatureCollection", features: [] },
      { status: 502 }
    );
  }
}
