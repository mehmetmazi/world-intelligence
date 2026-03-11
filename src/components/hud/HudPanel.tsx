"use client";

import ClockDisplay from "./ClockDisplay";
import CoordinateDisplay from "./CoordinateDisplay";
import LayerToggle from "./LayerToggle";
import BasemapSelector from "./BasemapSelector";
import StatusBar from "./StatusBar";

export default function HudPanel() {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        bottom: 0,
        width: 280,
        background: "#111820dd",
        borderRight: "1px solid #1e2d3d",
        zIndex: 50,
        display: "flex",
        flexDirection: "column",
        backdropFilter: "blur(12px)",
        fontFamily: "var(--font-mono)",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "12px 12px 8px",
          borderBottom: "1px solid #1e2d3d",
        }}
      >
        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: "#00ffaa",
            letterSpacing: "0.15em",
            textShadow: "0 0 10px #00ffaa44",
          }}
        >
          WORLD INTELLIGENCE
        </div>
        <div style={{ fontSize: 9, color: "#3a4a5a", marginTop: 2 }}>
          GEOSPATIAL OPERATIONS CENTER v1.0
        </div>
      </div>

      {/* Clock */}
      <ClockDisplay />

      {/* Map Style */}
      <BasemapSelector />

      {/* Layers */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        <LayerToggle />
      </div>

      {/* Cursor */}
      <CoordinateDisplay />

      {/* Status */}
      <StatusBar />
    </div>
  );
}
