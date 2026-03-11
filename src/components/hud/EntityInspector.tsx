"use client";

import { useStore } from "@/store";
import { LAYER_HEX_COLORS } from "@/lib/constants";
import {
  formatAltitude,
  formatSpeed,
  formatMagnitude,
  formatCoord,
} from "@/lib/formatters";
import { FACTION_HEX_COLORS } from "@/lib/constants";
import type {
  FlightEntity,
  ShipEntity,
  SatelliteEntity,
  EarthquakeEntity,
  FireEntity,
  ConflictEntity,
  EnergyEntity,
  PipelineEntity,
  WarSimEntity,
} from "@/store/types";

function renderFlightDetails(d: FlightEntity) {
  return [
    ["Callsign", d.callsign || "N/A"],
    ["ICAO24", d.icao24],
    ["Country", d.originCountry],
    ["Altitude", formatAltitude(d.altitude)],
    ["Speed", formatSpeed(d.velocity)],
    ["Heading", `${Math.round(d.heading)}°`],
    ["Vert Rate", `${d.verticalRate > 0 ? "+" : ""}${Math.round(d.verticalRate)} m/s`],
    ["On Ground", d.onGround ? "YES" : "NO"],
    ["Squawk", d.squawk || "N/A"],
  ];
}

function renderShipDetails(d: ShipEntity) {
  return [
    ["Name", d.name],
    ["MMSI", d.mmsi],
    ["Type", d.shipType],
    ["Flag", d.flag],
    ["Speed", `${d.speed.toFixed(1)} kts`],
    ["Course", `${Math.round(d.course)}°`],
    ["Destination", d.destination || "N/A"],
  ];
}

function renderSatelliteDetails(d: SatelliteEntity) {
  return [
    ["Name", d.name],
    ["NORAD ID", String(d.noradId)],
    ["Altitude", `${d.altitude.toFixed(1)} km`],
    ["Velocity", `${d.velocity.toFixed(2)} km/s`],
    ["Position", `${formatCoord(d.latitude, true)} ${formatCoord(d.longitude, false)}`],
  ];
}

function renderEarthquakeDetails(d: EarthquakeEntity) {
  return [
    ["Magnitude", formatMagnitude(d.magnitude)],
    ["Depth", `${d.depth.toFixed(1)} km`],
    ["Location", d.place],
    ["Time", new Date(d.time).toISOString().replace("T", " ").substring(0, 19)],
    ["Tsunami", d.tsunami ? "WARNING" : "No"],
  ];
}

function renderFireDetails(d: FireEntity) {
  return [
    ["Brightness", `${Math.round(d.brightness)} K`],
    ["Confidence", d.confidence],
    ["Satellite", d.satellite],
    ["Date", d.acqDate],
    ["Time", d.acqTime],
  ];
}

function renderConflictDetails(d: ConflictEntity) {
  return [
    ["Type", d.eventType],
    ["Country", d.country],
    ["Location", d.location],
    ["Date", d.eventDate],
    ["Fatalities", String(d.fatalities)],
  ];
}

function renderEnergyDetails(d: EnergyEntity) {
  const typeLabel =
    d.type === "refinery"
      ? "Refinery"
      : d.type === "oil_field"
        ? "Oil Field"
        : "Offshore Platform";
  return [
    ["Name", d.name],
    ["Facility", typeLabel],
    ["Operator", d.operator],
    ["Capacity", d.capacity],
    ["Country", d.country],
    ["Region", d.region],
  ];
}

function renderPipelineDetails(d: PipelineEntity) {
  return [
    ["Name", d.name],
    ["Type", d.type.toUpperCase()],
    ["Status", d.status.toUpperCase()],
    ["Capacity", d.capacity],
    ["Length", d.length],
    ["Countries", d.countries],
  ];
}

function renderWarSimDetails(d: WarSimEntity) {
  const factionLabel = d.faction.replace("_", " ").toUpperCase();
  const rows: string[][] = [
    ["Name", d.name],
    ["Faction", factionLabel],
    ["Type", d.type.toUpperCase()],
    ["Status", d.status.toUpperCase()],
    ["Phase", String(d.phase)],
  ];
  if (d.notes) rows.push(["Intel", d.notes]);
  return rows;
}

export default function EntityInspector() {
  const selectedEntity = useStore((s) => s.selectedEntity);
  const setSelectedEntity = useStore((s) => s.setSelectedEntity);

  if (!selectedEntity) return null;

  const { layerId, data } = selectedEntity;
  let color = LAYER_HEX_COLORS[layerId] || "#ffffff";
  if (layerId === "warsim") {
    const wsData = data as WarSimEntity;
    color = FACTION_HEX_COLORS[wsData.faction] || color;
  }

  let title = layerId.toUpperCase();
  let rows: string[][] = [];

  switch (layerId) {
    case "flights":
      title = "AIRCRAFT";
      rows = renderFlightDetails(data as FlightEntity);
      break;
    case "ships":
      title = "VESSEL";
      rows = renderShipDetails(data as ShipEntity);
      break;
    case "satellites":
      title = "SATELLITE";
      rows = renderSatelliteDetails(data as SatelliteEntity);
      break;
    case "earthquakes":
      title = "EARTHQUAKE";
      rows = renderEarthquakeDetails(data as EarthquakeEntity);
      break;
    case "fires":
      title = "FIRE";
      rows = renderFireDetails(data as FireEntity);
      break;
    case "conflicts":
      title = "CONFLICT";
      rows = renderConflictDetails(data as ConflictEntity);
      break;
    case "energy":
      title = "ENERGY FACILITY";
      rows = renderEnergyDetails(data as EnergyEntity);
      break;
    case "pipelines": {
      title = "PIPELINE";
      // GeoJSON picks return { properties: {...} }
      const props = (data as unknown as Record<string, unknown>).properties as PipelineEntity | undefined;
      if (props) rows = renderPipelineDetails(props);
      break;
    }
    case "warsim":
      title = "WAR SIMULATION";
      rows = renderWarSimDetails(data as WarSimEntity);
      break;
  }

  return (
    <div
      style={{
        position: "absolute",
        bottom: 16,
        left: 300,
        background: "#111820ee",
        border: `1px solid ${color}44`,
        borderRadius: 4,
        padding: 12,
        minWidth: 250,
        maxWidth: 350,
        zIndex: 100,
        backdropFilter: "blur(8px)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 8,
        }}
      >
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color,
            letterSpacing: "0.1em",
          }}
        >
          {title}
        </div>
        <button
          onClick={() => setSelectedEntity(null)}
          style={{
            background: "none",
            border: "none",
            color: "#6b7f8e",
            cursor: "pointer",
            fontSize: 14,
            padding: "0 4px",
            fontFamily: "var(--font-mono)",
          }}
        >
          x
        </button>
      </div>
      {rows.map(([label, value]) => (
        <div
          key={label}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "2px 0",
            fontSize: 11,
            gap: 12,
          }}
        >
          <span style={{ color: "#6b7f8e" }}>{label}</span>
          <span
            style={{
              color: "#c5d0dc",
              textAlign: "right",
              wordBreak: "break-word",
              maxWidth: 200,
            }}
          >
            {value}
          </span>
        </div>
      ))}
    </div>
  );
}
