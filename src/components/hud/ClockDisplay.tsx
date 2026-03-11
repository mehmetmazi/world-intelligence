"use client";

import { useState, useEffect } from "react";
import { formatUTCTime, formatLocalTime } from "@/lib/formatters";

export default function ClockDisplay() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: "8px 12px", borderBottom: "1px solid #1e2d3d" }}>
      <div style={{ fontSize: 10, color: "#6b7f8e", marginBottom: 4 }}>
        TIME
      </div>
      <div style={{ fontSize: 11, color: "#00ffaa", fontFamily: "var(--font-mono)" }}>
        {formatUTCTime(now)}
      </div>
      <div style={{ fontSize: 11, color: "#6b7f8e", fontFamily: "var(--font-mono)" }}>
        {formatLocalTime(now)}
      </div>
    </div>
  );
}
