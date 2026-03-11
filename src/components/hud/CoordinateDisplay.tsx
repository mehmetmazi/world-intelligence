"use client";

import { useStore } from "@/store";
import { formatCoord } from "@/lib/formatters";

export default function CoordinateDisplay() {
  const pos = useStore((s) => s.cursorPosition);

  return (
    <div style={{ padding: "8px 12px", borderBottom: "1px solid #1e2d3d" }}>
      <div style={{ fontSize: 10, color: "#6b7f8e", marginBottom: 4 }}>
        CURSOR
      </div>
      <div
        style={{
          fontSize: 11,
          color: pos ? "#c5d0dc" : "#3a4a5a",
          fontFamily: "var(--font-mono)",
        }}
      >
        {pos
          ? `${formatCoord(pos.lat, true)}  ${formatCoord(pos.lng, false)}`
          : "--- ---"}
      </div>
    </div>
  );
}
