"use client";

import { useStore } from "@/store";
import {
  formatCoord,
  formatDistance,
  formatDistanceNm,
  formatDistanceMi,
  formatBearing,
} from "@/lib/formatters";
import { haversineDistance, initialBearing } from "@/lib/geo";

const ACCENT = "#00ffaa";

export default function DistanceCalculator() {
  const active = useStore((s) => s.distanceToolActive);
  const setActive = useStore((s) => s.setDistanceToolActive);
  const points = useStore((s) => s.distancePoints);
  const clearPoints = useStore((s) => s.clearDistancePoints);

  // Only show when tool is active or points are placed
  if (!active && points.length === 0) return null;

  const hasTwo = points.length === 2;
  const distKm = hasTwo
    ? haversineDistance(
        points[0].lat,
        points[0].lng,
        points[1].lat,
        points[1].lng
      )
    : null;
  const bearing = hasTwo
    ? initialBearing(
        points[0].lat,
        points[0].lng,
        points[1].lat,
        points[1].lng
      )
    : null;

  const statusText = active
    ? points.length === 0
      ? "CLICK FIRST POINT ON GLOBE"
      : points.length === 1
        ? "CLICK SECOND POINT ON GLOBE"
        : "MEASUREMENT COMPLETE"
    : "TOOL INACTIVE";

  return (
    <div
      style={{
        position: "absolute",
        bottom: 16,
        right: 16,
        background: "#111820ee",
        border: `1px solid ${ACCENT}44`,
        borderRadius: 4,
        padding: 12,
        minWidth: 230,
        maxWidth: 300,
        zIndex: 100,
        backdropFilter: "blur(8px)",
        fontFamily: "var(--font-mono)",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 6,
        }}
      >
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: ACCENT,
            letterSpacing: "0.1em",
            textShadow: `0 0 10px ${ACCENT}44`,
          }}
        >
          DISTANCE TOOL
        </div>
        <button
          onClick={() => {
            setActive(false);
            clearPoints();
          }}
          style={{
            background: "none",
            border: "none",
            color: "#6b7f8e",
            cursor: "pointer",
            fontSize: 14,
            padding: "0 4px",
            fontFamily: "var(--font-mono)",
            lineHeight: 1,
          }}
        >
          ×
        </button>
      </div>

      {/* Status */}
      <div
        style={{
          fontSize: 9,
          color: active ? ACCENT : "#6b7f8e",
          marginBottom: 8,
          letterSpacing: "0.05em",
        }}
      >
        {statusText}
      </div>

      {/* Point A */}
      {points.length >= 1 && (
        <Row
          label="POINT A"
          value={`${formatCoord(points[0].lat, true)}  ${formatCoord(points[0].lng, false)}`}
        />
      )}

      {/* Point B */}
      {points.length >= 2 && (
        <Row
          label="POINT B"
          value={`${formatCoord(points[1].lat, true)}  ${formatCoord(points[1].lng, false)}`}
        />
      )}

      {/* Results */}
      {distKm !== null && (
        <>
          <div
            style={{
              borderTop: "1px solid #1e2d3d",
              margin: "6px 0",
            }}
          />
          <Row label="DISTANCE" value={formatDistance(distKm)} highlight />
          <Row label="NAUTICAL" value={formatDistanceNm(distKm)} />
          <Row label="STATUTE" value={formatDistanceMi(distKm)} />
        </>
      )}
      {bearing !== null && (
        <Row label="BEARING" value={formatBearing(bearing)} />
      )}

      {/* Action buttons */}
      <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
        <button onClick={() => setActive(!active)} style={btnStyle(active)}>
          {active ? "DEACTIVATE" : "ACTIVATE"}
        </button>
        <button
          onClick={clearPoints}
          style={btnStyle(false)}
        >
          CLEAR
        </button>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "2px 0",
        fontSize: 11,
        gap: 12,
      }}
    >
      <span style={{ color: "#6b7f8e", fontSize: 10 }}>{label}</span>
      <span
        style={{
          color: highlight ? ACCENT : "#c5d0dc",
          textAlign: "right",
          fontWeight: highlight ? 700 : 400,
        }}
      >
        {value}
      </span>
    </div>
  );
}

function btnStyle(highlight: boolean): React.CSSProperties {
  return {
    background: highlight ? `${ACCENT}22` : "transparent",
    border: `1px solid ${highlight ? `${ACCENT}44` : "#1e2d3d"}`,
    borderRadius: 3,
    color: highlight ? ACCENT : "#6b7f8e",
    cursor: "pointer",
    fontSize: 9,
    fontFamily: "var(--font-mono)",
    padding: "4px 10px",
    letterSpacing: "0.05em",
    flex: 1,
    transition: "all 0.15s",
  };
}
