"use client";

import { useStore } from "@/store";
import { BASEMAP_OPTIONS } from "@/lib/constants";

export default function BasemapSelector() {
  const basemapId = useStore((s) => s.basemapId);
  const setBasemapId = useStore((s) => s.setBasemapId);

  return (
    <div style={{ padding: "8px 12px", borderBottom: "1px solid #1e2d3d" }}>
      <div style={{ fontSize: 10, color: "#6b7f8e", marginBottom: 8 }}>
        MAP STYLE
      </div>
      <div
        style={{
          display: "flex",
          gap: 4,
          flexWrap: "wrap",
        }}
      >
        {BASEMAP_OPTIONS.map((opt) => {
          const active = opt.id === basemapId;
          return (
            <button
              key={opt.id}
              onClick={() => setBasemapId(opt.id)}
              title={opt.name}
              style={{
                padding: "4px 8px",
                fontSize: 9,
                fontFamily: "var(--font-mono)",
                fontWeight: 600,
                letterSpacing: "0.08em",
                border: `1px solid ${active ? "#00ffaa" : "#1e2d3d"}`,
                borderRadius: 3,
                background: active ? "#00ffaa18" : "#0d131a",
                color: active ? "#00ffaa" : "#4a5a6a",
                cursor: "pointer",
                transition: "all 0.15s ease",
                textTransform: "uppercase",
                boxShadow: active ? "0 0 8px #00ffaa22" : "none",
                outline: "none",
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  e.currentTarget.style.borderColor = "#2a4a6b";
                  e.currentTarget.style.color = "#8a9aaa";
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  e.currentTarget.style.borderColor = "#1e2d3d";
                  e.currentTarget.style.color = "#4a5a6a";
                }
              }}
            >
              {opt.shortName}
            </button>
          );
        })}
      </div>
    </div>
  );
}
