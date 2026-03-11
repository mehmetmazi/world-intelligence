"use client";

import dynamic from "next/dynamic";

const Dashboard = dynamic(() => import("@/components/Dashboard"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#0a0e14",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "monospace",
        color: "#00ffaa",
        fontSize: 14,
      }}
    >
      INITIALIZING WORLD INTELLIGENCE...
    </div>
  ),
});

export default function Home() {
  return <Dashboard />;
}
