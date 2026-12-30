import { useEffect, useState } from "react";

export default function CursorSpotlight() {
  const [cursor, setCursor] = useState({ x: -500, y: -500, active: false });

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reduced) return;

    const onMove = (e) =>
      setCursor({ x: e.clientX, y: e.clientY, active: true });
    const onLeave = () => setCursor((prev) => ({ ...prev, active: false }));

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!cursor.active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="fixed inset-0 transition-opacity duration-200"
        style={{
          background: `radial-gradient(420px circle at ${cursor.x}px ${cursor.y}px, rgba(239, 68, 68, 0.16), rgba(249, 115, 22, 0.08) 45%, transparent 72%)`,
        }}
      />
      <div
        className="fixed top-0 left-0 h-7 w-7 rounded-full border border-[#FB923C]/70 shadow-[0_0_18px_rgba(239,68,68,0.65)] transition-transform duration-75"
        style={{
          transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0) translate(-50%, -50%)`,
        }}
      />
    </div>
  );
}
