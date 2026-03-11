"use client";

import { useEffect, useRef } from "react";

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    function draw() {
      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      canvas!.style.width = w + "px";
      canvas!.style.height = h + "px";
      ctx!.scale(dpr, dpr);
      ctx!.fillStyle = "#000";
      ctx!.fillRect(0, 0, w, h);

      // Seeded random for consistent star positions
      let seed = 42;
      function rand() {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      }

      // Dim background stars
      for (let i = 0; i < 700; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const r = rand() * 0.7 + 0.15;
        const a = rand() * 0.4 + 0.08;
        ctx!.beginPath();
        ctx!.arc(x, y, r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(255,255,255,${a})`;
        ctx!.fill();
      }

      // Medium stars
      for (let i = 0; i < 80; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const r = rand() * 1.0 + 0.6;
        const a = rand() * 0.4 + 0.5;
        ctx!.beginPath();
        ctx!.arc(x, y, r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(210,225,255,${a})`;
        ctx!.fill();
      }

      // Bright accent stars with glow
      const colors = ["180,200,255", "255,220,180", "200,180,255", "180,255,230"];
      for (let i = 0; i < 20; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const r = rand() * 1.2 + 1.0;
        const a = rand() * 0.3 + 0.5;
        const c = colors[i % colors.length];

        // Glow halo
        ctx!.beginPath();
        ctx!.arc(x, y, r * 4, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${c},${a * 0.08})`;
        ctx!.fill();

        // Core
        ctx!.beginPath();
        ctx!.arc(x, y, r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${c},${a})`;
        ctx!.fill();
      }
    }

    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
