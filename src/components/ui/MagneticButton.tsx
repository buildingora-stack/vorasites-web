import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type MagneticButtonProps = {
  children: ReactNode;
  distance?: number;
  max?: number;
  className?: string;
  fullWidth?: boolean;
};

const SPRING = { stiffness: 300, damping: 22, mass: 0.6 };

export function MagneticButton({
  children,
  distance = 0.25,
  max = 12,
  className,
  fullWidth = false,
}: MagneticButtonProps) {
  const outerRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  useEffect(() => {
    setEnabled(window.matchMedia("(pointer: fine)").matches);
  }, []);

  const reset = useCallback(() => {
    x.set(0);
    y.set(0);
    setActive(false);
  }, [x, y]);

  // Safety net: while active, if the pointer is outside the (static) outer box,
  // force a reset even if pointerleave never fired. Cleaned up automatically.
  useEffect(() => {
    if (!active) return;
    const check = (e: globalThis.PointerEvent) => {
      const el = outerRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const pad = max + 2;
      const inside =
        e.clientX >= r.left - pad &&
        e.clientX <= r.right + pad &&
        e.clientY >= r.top - pad &&
        e.clientY <= r.bottom + pad;
      if (!inside) reset();
    };
    window.addEventListener("pointermove", check);
    window.addEventListener("blur", reset);
    return () => {
      window.removeEventListener("pointermove", check);
      window.removeEventListener("blur", reset);
    };
  }, [active, max, reset]);

  const clamp = (v: number) => Math.max(-max, Math.min(max, v));

  const handleMove = (e: PointerEvent<HTMLSpanElement>) => {
    const el = outerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect(); // outer never moves -> true center
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set(clamp(dx * distance));
    y.set(clamp(dy * distance));
  };

  const display = fullWidth ? "block" : "inline-block";

  return (
    <span
      ref={outerRef}
      className={className}
      style={{ display }}
      onPointerEnter={enabled ? () => setActive(true) : undefined}
      onPointerMove={enabled ? handleMove : undefined}
      onPointerLeave={enabled ? reset : undefined}
      onPointerCancel={enabled ? reset : undefined}
    >
      <motion.span style={{ x: springX, y: springY, display }}>
        {children}
      </motion.span>
    </span>
  );
}
