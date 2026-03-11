"use client";

import { useStore } from "@/store";
import { FACTION_HEX_COLORS, WAR_SIM_PHASES } from "@/lib/constants";

const SPEED_OPTIONS = [
  { label: "0.25x", value: 2000 },
  { label: "0.5x", value: 1000 },
  { label: "1x", value: 500 },
  { label: "2x", value: 250 },
  { label: "4x", value: 125 },
];

export default function WarSimControls() {
  const visible = useStore((s) => s.layers.warsim?.visible);
  const playback = useStore((s) => s.warSimPlayback);
  const setPlayback = useStore((s) => s.setWarSimPlayback);
  const entityCount = useStore((s) => s.layers.warsim?.entityCount ?? 0);

  if (!visible) return null;

  const handlePlayPause = () => {
    setPlayback({ playing: !playback.playing });
  };

  const handleReset = () => {
    setPlayback({ currentTick: 0, playing: false, phase: 0, phaseLabel: WAR_SIM_PHASES[0] });
  };

  const handleStep = () => {
    if (playback.currentTick < playback.maxTick) {
      setPlayback({ currentTick: playback.currentTick + 1 });
    }
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const tick = parseInt(e.target.value);
    setPlayback({ currentTick: tick, playing: false });
  };

  const handleSpeed = (speed: number) => {
    setPlayback({ speed });
  };

  return (
    <div
      style={{
        position: "absolute",
        bottom: 16,
        left: "50%",
        transform: "translateX(-50%)",
        background: "#111820ee",
        border: "1px solid #1e2d3d",
        borderRadius: 6,
        padding: "10px 16px",
        zIndex: 100,
        backdropFilter: "blur(12px)",
        fontFamily: "var(--font-mono)",
        minWidth: 480,
        maxWidth: 640,
      }}
    >
      {/* Phase label + entity count */}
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
            color: "#ff6644",
            letterSpacing: "0.12em",
            textShadow: "0 0 8px #ff664444",
          }}
        >
          WARSIM: {playback.phaseLabel}
        </div>
        <div style={{ fontSize: 9, color: "#6b7f8e" }}>
          TICK {playback.currentTick}/{playback.maxTick} | {entityCount} UNITS
        </div>
      </div>

      {/* Timeline scrubber */}
      <div style={{ marginBottom: 8, position: "relative" }}>
        <input
          type="range"
          min={0}
          max={playback.maxTick}
          value={playback.currentTick}
          onChange={handleScrub}
          style={{
            width: "100%",
            height: 4,
            appearance: "none",
            background: `linear-gradient(to right, #ff6644 ${(playback.currentTick / playback.maxTick) * 100}%, #1e2d3d ${(playback.currentTick / playback.maxTick) * 100}%)`,
            borderRadius: 2,
            outline: "none",
            cursor: "pointer",
          }}
        />
        {/* Phase markers */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 7,
            color: "#3a4a5a",
            marginTop: 2,
            padding: "0 2px",
          }}
        >
          {Object.entries(WAR_SIM_PHASES).map(([tick, label]) => (
            <span key={tick} title={label}>
              P{tick}
            </span>
          ))}
        </div>
      </div>

      {/* Controls row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        {/* Reset */}
        <button
          onClick={handleReset}
          style={btnStyle}
          title="Reset"
        >
          {"<<"}
        </button>

        {/* Play/Pause */}
        <button
          onClick={handlePlayPause}
          style={{
            ...btnStyle,
            background: playback.playing ? "#ff664433" : "#00ffaa22",
            color: playback.playing ? "#ff6644" : "#00ffaa",
            borderColor: playback.playing ? "#ff664466" : "#00ffaa44",
            minWidth: 50,
          }}
        >
          {playback.playing ? "PAUSE" : "PLAY"}
        </button>

        {/* Step */}
        <button
          onClick={handleStep}
          style={btnStyle}
          title="Step forward"
        >
          {">"}
        </button>

        {/* Divider */}
        <div style={{ width: 1, height: 16, background: "#1e2d3d", margin: "0 4px" }} />

        {/* Speed controls */}
        {SPEED_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => handleSpeed(opt.value)}
            style={{
              ...btnStyle,
              fontSize: 8,
              padding: "2px 5px",
              background: playback.speed === opt.value ? "#ff664433" : "transparent",
              color: playback.speed === opt.value ? "#ff6644" : "#6b7f8e",
              borderColor: playback.speed === opt.value ? "#ff664466" : "#1e2d3d",
            }}
          >
            {opt.label}
          </button>
        ))}

        {/* Divider */}
        <div style={{ width: 1, height: 16, background: "#1e2d3d", margin: "0 4px" }} />

        {/* Faction legend */}
        <div style={{ display: "flex", gap: 6, marginLeft: "auto" }}>
          {Object.entries(FACTION_HEX_COLORS).map(([faction, color]) => (
            <div
              key={faction}
              title={faction.replace("_", " ").toUpperCase()}
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: color,
                boxShadow: `0 0 4px ${color}88`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  background: "transparent",
  border: "1px solid #1e2d3d",
  borderRadius: 3,
  color: "#6b7f8e",
  cursor: "pointer",
  fontSize: 10,
  fontFamily: "var(--font-mono)",
  padding: "3px 8px",
  transition: "all 0.15s",
};
