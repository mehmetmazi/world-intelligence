"use client";

import { useStore } from "@/store";
import { timeAgo } from "@/lib/formatters";

export default function StatusBar() {
  const layers = useStore((s) => s.layers);

  const activeLayers = Object.values(layers).filter((l) => l.visible);
  const totalEntities = activeLayers.reduce(
    (sum, l) => sum + l.entityCount,
    0
  );
  const errored = Object.values(layers).filter((l) => l.error);

  // Find most recent update
  const lastUpdate = Math.max(
    ...Object.values(layers)
      .map((l) => l.lastUpdated || 0)
      .filter(Boolean)
  );

  return (
    <div
      style={{
        padding: "8px 12px",
        fontSize: 10,
        color: "#6b7f8e",
        fontFamily: "var(--font-mono)",
      }}
    >
      <div style={{ marginBottom: 2 }}>
        <span style={{ color: "#00ffaa" }}>{activeLayers.length}</span> layers{" "}
        <span style={{ color: "#c5d0dc" }}>
          {totalEntities.toLocaleString()}
        </span>{" "}
        entities
      </div>
      <div>
        {lastUpdate > 0 && (
          <span>Updated {timeAgo(lastUpdate)}</span>
        )}
        {errored.length > 0 && (
          <span style={{ color: "#ff4444", marginLeft: 8 }}>
            {errored.length} error{errored.length > 1 ? "s" : ""}
          </span>
        )}
      </div>
    </div>
  );
}
