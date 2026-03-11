"use client";

import { useStore } from "@/store";
import Toggle from "@/components/ui/Toggle";
import type { ShipEntity } from "@/store/types";

function isTanker(d: ShipEntity): boolean {
  const t = d.shipType?.toLowerCase() ?? "";
  return t === "tanker" || t === "lng carrier";
}

export default function LayerToggle() {
  const layers = useStore((s) => s.layers);
  const toggleLayer = useStore((s) => s.toggleLayer);
  const shipFilter = useStore((s) => s.shipFilter);
  const setShipFilter = useStore((s) => s.setShipFilter);
  const ships = useStore((s) => s.ships);

  const tankerCount = ships.filter(isTanker).length;

  const layerOrder = [
    "flights",
    "ships",
    "satellites",
    "earthquakes",
    "fires",
    "conflicts",
    "cables",
    "pipelines",
    "energy",
    "warsim",
  ];

  return (
    <div style={{ padding: "8px 12px", borderBottom: "1px solid #1e2d3d" }}>
      <div style={{ fontSize: 10, color: "#6b7f8e", marginBottom: 8 }}>
        LAYERS
      </div>
      {layerOrder.map((id) => {
        const layer = layers[id];
        if (!layer) return null;
        return (
          <div key={id}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "4px 0",
                gap: 8,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: layer.color,
                    boxShadow: layer.visible
                      ? `0 0 6px ${layer.color}`
                      : "none",
                    opacity: layer.visible ? 1 : 0.3,
                  }}
                />
                <Toggle
                  checked={layer.visible}
                  onChange={() => toggleLayer(id)}
                  color={layer.color}
                />
                <span
                  style={{
                    fontSize: 11,
                    color: layer.visible ? "#c5d0dc" : "#4a5a6a",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  {layer.name}
                </span>
              </div>
              <span
                style={{
                  fontSize: 10,
                  color: layer.visible ? layer.color : "#3a4a5a",
                  fontFamily: "var(--font-mono)",
                  minWidth: 40,
                  textAlign: "right",
                }}
              >
                {layer.loading
                  ? "..."
                  : layer.entityCount > 0
                    ? layer.entityCount.toLocaleString()
                    : layer.error
                      ? "ERR"
                      : "0"}
              </span>
            </div>

            {/* Ship sub-filter: ALL / TANKERS */}
            {id === "ships" && layer.visible && (
              <div
                style={{
                  display: "flex",
                  gap: 4,
                  paddingLeft: 22,
                  paddingBottom: 4,
                  marginTop: -2,
                }}
              >
                <FilterPill
                  label="ALL"
                  active={shipFilter === "all"}
                  count={ships.length}
                  onClick={() => setShipFilter("all")}
                />
                <FilterPill
                  label="TANKERS"
                  active={shipFilter === "tankers"}
                  count={tankerCount}
                  accentColor="#ffa000"
                  onClick={() => setShipFilter("tankers")}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function FilterPill({
  label,
  active,
  count,
  accentColor,
  onClick,
}: {
  label: string;
  active: boolean;
  count: number;
  accentColor?: string;
  onClick: () => void;
}) {
  const color = accentColor && active ? accentColor : active ? "#00ffaa" : "#6b7f8e";
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? `${color}18` : "transparent",
        border: `1px solid ${active ? `${color}66` : "#1e2d3d"}`,
        borderRadius: 3,
        color,
        cursor: "pointer",
        fontSize: 9,
        fontFamily: "var(--font-mono)",
        padding: "2px 8px",
        letterSpacing: "0.04em",
        lineHeight: "16px",
        transition: "all 0.15s",
      }}
    >
      {label}
      {active && (
        <span style={{ marginLeft: 4, opacity: 0.7 }}>{count}</span>
      )}
    </button>
  );
}
