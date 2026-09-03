import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "./ui";

/*
 * Extension point: everything visual in the hero lives inside this component.
 * A react-three-fiber canvas can be dropped in behind the annotation layer
 * without touching the surrounding layout — see the reserved <div> below.
 */
export default function HeroDrawing() {
  const reduce = useReducedMotion();

  const draw = (delay: number, duration = 1.1) => ({
    initial: reduce ? undefined : { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { duration, delay, ease: EASE },
  });

  const fade = (delay: number) => ({
    initial: reduce ? undefined : { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <div className="relative h-full w-full">
      {/* Reserved surface for a future 3D scene */}
      <div aria-hidden="true" className="absolute inset-0" data-scene-slot="hero" />

      <svg
        viewBox="0 0 560 660"
        role="img"
        aria-label="Technical drawing: survey target, dimension line and section marker"
        className="absolute inset-0 h-full w-full overflow-visible"
        fill="none"
      >
        {/* --- sheet frame + corner ticks --- */}
        <motion.path
          d="M40 40 H520 V620 H40 Z"
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="1"
          {...draw(0.05, 1.4)}
        />
        <motion.g stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" {...fade(0.5)}>
          <path d="M40 62h22M62 40v22" />
          <path d="M520 62h-22M498 40v22" />
          <path d="M40 598h22M62 620v-22" />
          <path d="M520 598h-22M498 620v-22" />
        </motion.g>

        {/* --- fine construction grid --- */}
        <motion.g stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" {...fade(0.15)}>
          <path d="M160 40v580M280 40v580M400 40v580" />
          <path d="M40 175h480M40 330h480M40 485h480" />
        </motion.g>

        {/* --- survey target: concentric rings --- */}
        <g color="currentColor">
          {[36, 70, 104, 150].map((r, i) => (
            <motion.circle
              key={r}
              cx="300"
              cy="300"
              r={r}
              stroke="var(--color-accent)"
              strokeOpacity={i === 1 ? 0.9 : 0.32}
              strokeWidth={i === 1 ? 1.2 : 1}
              {...draw(0.35 + i * 0.09, 1.2)}
            />
          ))}

          {/* crosshair */}
          <motion.path
            d="M300 128v344M128 300h344"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1"
            {...draw(0.6, 1.2)}
          />
          <motion.circle
            cx="300"
            cy="300"
            r="3.5"
            fill="var(--color-accent)"
            {...fade(1.15)}
          />

          {/* rotating radial dial */}
          <motion.g
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          >
            {Array.from({ length: 48 }).map((_, i) => (
              <line
                key={i}
                x1="300"
                y1="140"
                x2="300"
                y2={i % 4 === 0 ? 152 : 147}
                stroke="currentColor"
                strokeOpacity={i % 4 === 0 ? 0.5 : 0.22}
                strokeWidth="1"
                transform={`rotate(${i * 7.5} 300 300)`}
              />
            ))}
            <path
              d="M300 158 L306 172 L294 172 Z"
              fill="var(--color-accent)"
              fillOpacity="0.85"
            />
          </motion.g>
        </g>

        {/* --- dimension line with arrowheads --- */}
        <motion.g {...fade(1.0)}>
          <path
            d="M40 470h480"
            stroke="var(--color-accent)"
            strokeOpacity="0.75"
            strokeWidth="1"
          />
          <path d="M40 462v16M520 462v16" stroke="var(--color-accent)" strokeOpacity="0.75" strokeWidth="1" />
          <path d="M40 470l9-4v8zM520 470l-9-4v8z" fill="var(--color-accent)" fillOpacity="0.75" />
          <rect x="252" y="460" width="96" height="20" fill="var(--color-ink)" />
          <text
            x="300"
            y="474"
            textAnchor="middle"
            fill="var(--color-accent)"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              letterSpacing: "0.18em",
            }}
          >
            12 400
          </text>
        </motion.g>

        {/* --- vertical dimension --- */}
        <motion.g {...fade(1.2)}>
          <path d="M492 40v580" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
          <path d="M484 40h16M484 620h16" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
        </motion.g>

        {/* --- section marker A—A --- */}
        <motion.g {...fade(1.3)}>
          <path
            d="M40 522h180"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="14 5 3 5"
          />
          <circle cx="232" cy="522" r="13" stroke="var(--color-accent)" strokeWidth="1" fill="var(--color-ink)" />
          <text
            x="232"
            y="526"
            textAnchor="middle"
            fill="var(--color-accent)"
            style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.1em" }}
          >
            A
          </text>
        </motion.g>

        {/* --- annotation: leader line to the ring --- */}
        <motion.g {...fade(1.4)}>
          <path
            d="M404 218 L446 176 L520 176"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <circle cx="404" cy="218" r="2.5" fill="var(--color-accent)" />
          <text
            x="520"
            y="170"
            textAnchor="end"
            fill="currentColor"
            fillOpacity="0.55"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 9.5,
              letterSpacing: "0.2em",
            }}
          >
            R 10 400 / DATUM
          </text>
        </motion.g>

        {/* --- small plan blocks, bottom-left --- */}
        <motion.g stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" {...fade(1.5)}>
          <rect x="72" y="546" width="42" height="42" />
          <rect x="122" y="558" width="26" height="30" />
          <path d="M72 567h42M93 546v42" strokeOpacity="0.18" />
        </motion.g>

        {/* --- sheet number --- */}
        <motion.text
          x="520"
          y="596"
          textAnchor="end"
          fill="currentColor"
          fillOpacity="0.5"
          style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.22em" }}
          {...fade(1.6)}
        >
          VRS / A-001
        </motion.text>
      </svg>
    </div>
  );
}
