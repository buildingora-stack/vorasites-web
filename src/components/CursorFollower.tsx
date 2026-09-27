"use client";
import { useEffect, useState, useRef } from "react";

const DOT_SMOOTHNESS = 0.2;
const BORDER_DOT_SMOOTHNESS = 0.06;

export default function CursorFollower() {
  const [fine, setFine] = useState(false);
  const [visible, setVisible] = useState(false);

  const dotRef = useRef({ x: -100, y: -100, targetX: -100, targetY: -100 });
  const ringRef = useRef({ x: -100, y: -100, targetX: -100, targetY: -100 });
  const rafRef = useRef<number>(0);
  const [renderTick, setRenderTick] = useState(0);

  useEffect(() => {
    const m = window.matchMedia("(pointer: fine)");
    const onChange = () => setFine(m.matches);
    onChange();
    m.addEventListener("change", onChange);

    const onMove = (e: MouseEvent) => {
      dotRef.current.targetX = e.clientX;
      dotRef.current.targetY = e.clientY;
      ringRef.current.targetX = e.clientX;
      ringRef.current.targetY = e.clientY;
      setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    const animate = () => {
      dotRef.current.x += (dotRef.current.targetX - dotRef.current.x) * DOT_SMOOTHNESS;
      dotRef.current.y += (dotRef.current.targetY - dotRef.current.y) * DOT_SMOOTHNESS;

      ringRef.current.x += (ringRef.current.targetX - ringRef.current.x) * BORDER_DOT_SMOOTHNESS;
      ringRef.current.y += (ringRef.current.targetY - ringRef.current.y) * BORDER_DOT_SMOOTHNESS;

      setRenderTick((t) => t + 1);
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      m.removeEventListener("change", onChange);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (!fine) return null;

  const dX = Math.round(dotRef.current.x);
  const dY = Math.round(dotRef.current.y);
  const rX = Math.round(ringRef.current.x);
  const rY = Math.round(ringRef.current.y);

  return (
    <div className="pointer-events-none fixed inset-0 z-50" style={{ pointerEvents: "none" }}>
      {/* Dot — faster, closer to mouse */}
      <div
        className="absolute mix-blend-difference will-change-transform"
        style={{
          left: dX,
          top: dY,
          width: 10,
          height: 10,
          transform: `translate(-50%, -50%)`,
          opacity: visible ? 1 : 0,
          transition: "opacity 120ms ease",
        }}
      >
        <span className="block h-[6px] w-[6px] rounded-full shadow-sm" style={{ backgroundColor: "#4e6e68" }} />
      </div>
      {/* Ring — slower, trails behind */}
      <div
        className="absolute will-change-transform"
        style={{
          left: rX,
          top: rY,
          width: 28,
          height: 28,
          transform: `translate(-50%, -50%)`,
          opacity: visible ? 1 : 0,
          transition: "opacity 200ms ease",
        }}
      >
        <span
          className="block h-full w-full rounded-full backdrop-blur-[1px]"
          style={{ border: "1.5px solid #4e6e68", opacity: 0.92 }}
        />
      </div>
    </div>
  );
}
