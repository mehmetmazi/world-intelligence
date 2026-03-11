"use client";

interface ToggleProps {
  checked: boolean;
  onChange: () => void;
  color?: string;
}

export default function Toggle({ checked, onChange, color = "#00ffaa" }: ToggleProps) {
  return (
    <button
      onClick={onChange}
      style={{
        width: 32,
        height: 16,
        borderRadius: 8,
        border: `1px solid ${checked ? color : "#2a3a4a"}`,
        background: checked ? `${color}33` : "#111820",
        position: "relative",
        cursor: "pointer",
        transition: "all 0.2s",
        padding: 0,
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: checked ? color : "#4a5a6a",
          position: "absolute",
          top: 2,
          left: checked ? 18 : 2,
          transition: "all 0.2s",
          boxShadow: checked ? `0 0 6px ${color}` : "none",
        }}
      />
    </button>
  );
}
