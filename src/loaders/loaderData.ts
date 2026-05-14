import type { ComponentType } from "react";
import DiagonalWave from "./DiagonalWave";
import ReverseDiagonal from "./ReverseDiagonal";
import Spiral from "./Spiral";
import Snake from "./Snake";
import Pinwheel from "./Pinwheel";
import Heartbeat from "./Heartbeat";
import Diamond from "./Diamond";
import BlinkRows from "./BlinkRows";
import BlinkColumns from "./BlinkColumns";
import ArrowRight from "./ArrowRight";
import ArrowDown from "./ArrowDown";
import Breathing from "./Breathing";
import Checkerboard from "./Checkerboard";
import Rain from "./Rain";
import Cross from "./Cross";
import CornerBounce from "./CornerBounce";
import ArrowMarch from "./ArrowMarch";
import Spiral5x5 from "./Spiral5x5";
import Hourglass from "./Hourglass";
import DnaHelix from "./DnaHelix";
import Orbit from "./Orbit";
import Ripple from "./Ripple";
import Constellation from "./Constellation";
import Vortex from "./Vortex";
import Radar from "./Radar";
import Waveform from "./Waveform";
import Meteor from "./Meteor";
import Crosshair from "./Crosshair";
import Galaxy from "./Galaxy";
import Lightning from "./Lightning";
import Bloom from "./Bloom";
import Chevron from "./Chevron";
import type { LoaderProps } from "./loaderUtils";

export interface LoaderEntry {
  name: string;
  component: ComponentType<LoaderProps>;
  code: string;
}

export const loaders: LoaderEntry[] = [
  {
    name: "Diagonal Wave",
    component: DiagonalWave,
    code: `export default function DiagonalWave({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-diagonal-wave {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          width: 18px;
          height: 18px;
        }
        .loader-diagonal-wave .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          animation: diagonal-wave-pulse 1.4s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.2s);
        }
        .loader-diagonal-wave.glow .dot {
          box-shadow:
            0 0 3px currentColor,
            0 0 9px currentColor;
        }
        .loader-diagonal-wave.glow.light .dot {
          box-shadow:
            0 0 1px rgb(0 0 0 / 0.2),
            0 0 0 3px rgb(0 0 0 / 0.04);
        }
        @keyframes diagonal-wave-pulse {
          0%, 100% { opacity: 0.15; }
          30%, 50% { opacity: 1; }
          80% { opacity: 0.15; }
        }
      \`}</style>
      <div className={\`loader-diagonal-wave \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="dot" style={{ "--d": Math.floor(i / 3) + (i % 3) }} />
        ))}
      </div>
    </>
  );
}`,
  },
  {
    name: "Reverse Diagonal",
    component: ReverseDiagonal,
    code: `export default function ReverseDiagonal({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-reverse-diagonal {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          width: 18px;
          height: 18px;
        }
        .loader-reverse-diagonal .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          animation: reverse-diag-pulse 1.4s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.2s);
        }
        .loader-reverse-diagonal.glow .dot {
          box-shadow:
            0 0 3px currentColor,
            0 0 9px currentColor;
        }
        .loader-reverse-diagonal.glow.light .dot {
          box-shadow:
            0 0 1px rgb(0 0 0 / 0.2),
            0 0 0 3px rgb(0 0 0 / 0.04);
        }
        @keyframes reverse-diag-pulse {
          0%, 100% { opacity: 0.15; }
          30%, 50% { opacity: 1; }
          80% { opacity: 0.15; }
        }
      \`}</style>
      <div className={\`loader-reverse-diagonal \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 9 }).map((_, i) => {
          const row = Math.floor(i / 3);
          const col = i % 3;
          return <div key={i} className="dot" style={{ "--d": (2 - row) + col }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Spiral",
    component: Spiral,
    code: `const spiralOrder = [0, 1, 2, 5, 8, 7, 6, 3, 4];

export default function Spiral({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-spiral {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          width: 18px;
          height: 18px;
        }
        .loader-spiral .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          animation: spiral-pulse 1.8s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.15s);
        }
        .loader-spiral.glow .dot {
          box-shadow:
            0 0 3px currentColor,
            0 0 9px currentColor;
        }
        .loader-spiral.glow.light .dot {
          box-shadow:
            0 0 1px rgb(0 0 0 / 0.2),
            0 0 0 3px rgb(0 0 0 / 0.04);
        }
        @keyframes spiral-pulse {
          0%, 100% { opacity: 0.15; }
          20%, 35% { opacity: 1; }
          60% { opacity: 0.15; }
        }
      \`}</style>
      <div className={\`loader-spiral \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="dot" style={{ "--d": spiralOrder.indexOf(i) }} />
        ))}
      </div>
    </>
  );
}`,
  },
  {
    name: "Snake",
    component: Snake,
    code: `const snakeOrder = [0, 1, 2, 5, 4, 3, 6, 7, 8];

export default function Snake({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-snake {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          width: 18px;
          height: 18px;
        }
        .loader-snake .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          animation: snake-trace 2s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.15s);
        }
        .loader-snake.glow .dot {
          box-shadow:
            0 0 3px currentColor,
            0 0 9px currentColor;
        }
        .loader-snake.glow.light .dot {
          box-shadow:
            0 0 1px rgb(0 0 0 / 0.2),
            0 0 0 3px rgb(0 0 0 / 0.04);
        }
        @keyframes snake-trace {
          0%, 100% { opacity: 0.15; }
          15%, 25% { opacity: 1; }
          50% { opacity: 0.15; }
        }
      \`}</style>
      <div className={\`loader-snake \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="dot" style={{ "--d": snakeOrder.indexOf(i) }} />
        ))}
      </div>
    </>
  );
}`,
  },
  {
    name: "Pinwheel",
    component: Pinwheel,
    code: `const edgeOrder = [7, 0, 1, 6, -1, 2, 5, 4, 3];

export default function Pinwheel({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-pinwheel {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          width: 18px;
          height: 18px;
        }
        .loader-pinwheel .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          animation: pinwheel-rotate 1.6s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.12s);
        }
        .loader-pinwheel .dot.center {
          opacity: 0.6;
          animation: none;
        }
        .loader-pinwheel.glow .dot {
          box-shadow:
            0 0 3px currentColor,
            0 0 9px currentColor;
        }
        .loader-pinwheel.glow.light .dot {
          box-shadow:
            0 0 1px rgb(0 0 0 / 0.2),
            0 0 0 3px rgb(0 0 0 / 0.04);
        }
        @keyframes pinwheel-rotate {
          0%, 100% { opacity: 0.15; }
          15%, 30% { opacity: 1; }
          55% { opacity: 0.15; }
        }
      \`}</style>
      <div className={\`loader-pinwheel \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className={\`dot \${i === 4 ? "center" : ""}\`} style={{ "--d": edgeOrder[i] }} />
        ))}
      </div>
    </>
  );
}`,
  },
  {
    name: "Heartbeat",
    component: Heartbeat,
    code: `const distMap = [2, 1, 2, 1, 0, 1, 2, 1, 2];

export default function Heartbeat({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-heartbeat {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          width: 18px;
          height: 18px;
        }
        .loader-heartbeat .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          animation: heartbeat-pulse 1.4s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.18s);
        }
        .loader-heartbeat.glow .dot {
          box-shadow:
            0 0 3px currentColor,
            0 0 9px currentColor;
        }
        .loader-heartbeat.glow.light .dot {
          box-shadow:
            0 0 1px rgb(0 0 0 / 0.2),
            0 0 0 3px rgb(0 0 0 / 0.04);
        }
        @keyframes heartbeat-pulse {
          0%, 100% { opacity: 0.15; }
          25%, 40% { opacity: 1; }
          65% { opacity: 0.15; }
        }
      \`}</style>
      <div className={\`loader-heartbeat \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="dot" style={{ "--d": distMap[i] }} />
        ))}
      </div>
    </>
  );
}`,
  },
  {
    name: "Diamond",
    component: Diamond,
    code: `export default function Diamond({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-diamond {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          width: 18px;
          height: 18px;
        }
        .loader-diamond .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          animation: diamond-expand 1.4s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.2s);
        }
        .loader-diamond.glow .dot {
          box-shadow:
            0 0 3px currentColor,
            0 0 9px currentColor;
        }
        .loader-diamond.glow.light .dot {
          box-shadow:
            0 0 1px rgb(0 0 0 / 0.2),
            0 0 0 3px rgb(0 0 0 / 0.04);
        }
        @keyframes diamond-expand {
          0%, 100% { opacity: 0.15; }
          30%, 50% { opacity: 1; }
          75% { opacity: 0.15; }
        }
      \`}</style>
      <div className={\`loader-diamond \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 9 }).map((_, i) => {
          const row = Math.floor(i / 3);
          const col = i % 3;
          const dist = Math.abs(row - 1) + Math.abs(col - 1);
          return <div key={i} className="dot" style={{ "--d": dist }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Blink Rows",
    component: BlinkRows,
    code: `export default function BlinkRows({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-blink-rows {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          width: 18px;
          height: 18px;
        }
        .loader-blink-rows .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          animation: blink-rows-pulse 1.2s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.25s);
        }
        .loader-blink-rows.glow .dot {
          box-shadow:
            0 0 3px currentColor,
            0 0 9px currentColor;
        }
        .loader-blink-rows.glow.light .dot {
          box-shadow:
            0 0 1px rgb(0 0 0 / 0.2),
            0 0 0 3px rgb(0 0 0 / 0.04);
        }
        @keyframes blink-rows-pulse {
          0%, 100% { opacity: 0.15; }
          25%, 45% { opacity: 1; }
          70% { opacity: 0.15; }
        }
      \`}</style>
      <div className={\`loader-blink-rows \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="dot" style={{ "--d": Math.floor(i / 3) }} />
        ))}
      </div>
    </>
  );
}`,
  },
  {
    name: "Blink Columns",
    component: BlinkColumns,
    code: `export default function BlinkColumns({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-blink-columns {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          width: 18px;
          height: 18px;
        }
        .loader-blink-columns .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          animation: blink-cols-pulse 1.2s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.25s);
        }
        .loader-blink-columns.glow .dot {
          box-shadow:
            0 0 3px currentColor,
            0 0 9px currentColor;
        }
        .loader-blink-columns.glow.light .dot {
          box-shadow:
            0 0 1px rgb(0 0 0 / 0.2),
            0 0 0 3px rgb(0 0 0 / 0.04);
        }
        @keyframes blink-cols-pulse {
          0%, 100% { opacity: 0.15; }
          25%, 45% { opacity: 1; }
          70% { opacity: 0.15; }
        }
      \`}</style>
      <div className={\`loader-blink-columns \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="dot" style={{ "--d": i % 3 }} />
        ))}
      </div>
    </>
  );
}`,
  },
  {
    name: "Arrow Right",
    component: ArrowRight,
    code: `export default function ArrowRight({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-arrow-right {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          width: 18px;
          height: 18px;
        }
        .loader-arrow-right .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.08;
        }
        .loader-arrow-right .dot.arrow {
          animation: arrow-right-sweep 1.2s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.2s);
        }
        .loader-arrow-right.glow .dot.arrow {
          box-shadow:
            0 0 3px currentColor,
            0 0 9px currentColor;
        }
        .loader-arrow-right.glow.light .dot.arrow {
          box-shadow:
            0 0 1px rgb(0 0 0 / 0.2),
            0 0 0 3px rgb(0 0 0 / 0.04);
        }
        @keyframes arrow-right-sweep {
          0%, 100% { opacity: 0.15; }
          30%, 50% { opacity: 1; }
          80% { opacity: 0.15; }
        }
      \`}</style>
      <div className={\`loader-arrow-right \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 9 }).map((_, i) => {
          const row = Math.floor(i / 3);
          const col = i % 3;
          const isArrow = (col === 0 && row === 1) || col === 1 || (col === 2 && row === 1);
          return <div key={i} className={\`dot \${isArrow ? "arrow" : ""}\`} style={{ "--d": col }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Arrow Down",
    component: ArrowDown,
    code: `export default function ArrowDown({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-arrow-down {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          width: 18px;
          height: 18px;
        }
        .loader-arrow-down .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.08;
        }
        .loader-arrow-down .dot.arrow {
          animation: arrow-down-sweep 1.2s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.2s);
        }
        .loader-arrow-down.glow .dot.arrow {
          box-shadow:
            0 0 3px currentColor,
            0 0 9px currentColor;
        }
        .loader-arrow-down.glow.light .dot.arrow {
          box-shadow:
            0 0 1px rgb(0 0 0 / 0.2),
            0 0 0 3px rgb(0 0 0 / 0.04);
        }
        @keyframes arrow-down-sweep {
          0%, 100% { opacity: 0.15; }
          30%, 50% { opacity: 1; }
          80% { opacity: 0.15; }
        }
      \`}</style>
      <div className={\`loader-arrow-down \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 9 }).map((_, i) => {
          const row = Math.floor(i / 3);
          const col = i % 3;
          const isArrow = (row === 0 && col === 1) || row === 1 || (row === 2 && col === 1);
          return <div key={i} className={\`dot \${isArrow ? "arrow" : ""}\`} style={{ "--d": row }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Breathing",
    component: Breathing,
    code: `export default function Breathing({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-breathing {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          width: 18px;
          height: 18px;
        }
        .loader-breathing .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          animation: breathing 2s ease-in-out infinite;
        }
        .loader-breathing.glow .dot {
          box-shadow:
            0 0 3px currentColor,
            0 0 9px currentColor;
        }
        .loader-breathing.glow.light .dot {
          box-shadow:
            0 0 1px rgb(0 0 0 / 0.2),
            0 0 0 3px rgb(0 0 0 / 0.04);
        }
        @keyframes breathing {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 1; }
        }
      \`}</style>
      <div className={\`loader-breathing \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="dot" />
        ))}
      </div>
    </>
  );
}`,
  },
  {
    name: "Checkerboard",
    component: Checkerboard,
    code: `export default function Checkerboard({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-checkerboard {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          width: 18px;
          height: 18px;
        }
        .loader-checkerboard .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
        }
        .loader-checkerboard .dot.even {
          animation: checker-a 1.2s ease-in-out infinite;
        }
        .loader-checkerboard .dot.odd {
          animation: checker-b 1.2s ease-in-out infinite;
        }
        .loader-checkerboard.glow .dot {
          box-shadow:
            0 0 3px currentColor,
            0 0 9px currentColor;
        }
        .loader-checkerboard.glow.light .dot {
          box-shadow:
            0 0 1px rgb(0 0 0 / 0.2),
            0 0 0 3px rgb(0 0 0 / 0.04);
        }
        @keyframes checker-a {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.15; }
        }
        @keyframes checker-b {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 1; }
        }
      \`}</style>
      <div className={\`loader-checkerboard \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 9 }).map((_, i) => {
          const row = Math.floor(i / 3);
          const col = i % 3;
          const isEven = (row + col) % 2 === 0;
          return <div key={i} className={\`dot \${isEven ? "even" : "odd"}\`} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Rain",
    component: Rain,
    code: `export default function Rain({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-rain {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          width: 18px;
          height: 18px;
        }
        .loader-rain .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          animation: rain-drop 1.2s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.2s + var(--col-offset) * 1s);
        }
        .loader-rain.glow .dot {
          box-shadow:
            0 0 3px currentColor,
            0 0 9px currentColor;
        }
        .loader-rain.glow.light .dot {
          box-shadow:
            0 0 1px rgb(0 0 0 / 0.2),
            0 0 0 3px rgb(0 0 0 / 0.04);
        }
        @keyframes rain-drop {
          0%, 100% { opacity: 0.15; }
          30%, 45% { opacity: 1; }
          70% { opacity: 0.15; }
        }
      \`}</style>
      <div className={\`loader-rain \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 9 }).map((_, i) => {
          const row = Math.floor(i / 3);
          const col = i % 3;
          return <div key={i} className="dot" style={{ "--d": row, "--col-offset": col * 0.15 }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Cross",
    component: Cross,
    code: `export default function Cross({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-cross {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          width: 18px;
          height: 18px;
        }
        .loader-cross .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.08;
        }
        .loader-cross .dot.cross {
          animation: cross-pulse 1.4s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.2s);
        }
        .loader-cross.glow .dot.cross {
          box-shadow:
            0 0 3px currentColor,
            0 0 9px currentColor;
        }
        .loader-cross.glow.light .dot.cross {
          box-shadow:
            0 0 1px rgb(0 0 0 / 0.2),
            0 0 0 3px rgb(0 0 0 / 0.04);
        }
        @keyframes cross-pulse {
          0%, 100% { opacity: 0.15; }
          30%, 50% { opacity: 1; }
          75% { opacity: 0.15; }
        }
      \`}</style>
      <div className={\`loader-cross \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 9 }).map((_, i) => {
          const row = Math.floor(i / 3);
          const col = i % 3;
          const isCross = row === 1 || col === 1;
          const dist = Math.abs(row - 1) + Math.abs(col - 1);
          return <div key={i} className={\`dot \${isCross ? "cross" : ""}\`} style={{ "--d": dist }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Corner Bounce",
    component: CornerBounce,
    code: `const cornerOrder = { 0: 0, 2: 1, 8: 2, 6: 3 };

export default function CornerBounce({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-corner-bounce {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          width: 18px;
          height: 18px;
        }
        .loader-corner-bounce .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.08;
        }
        .loader-corner-bounce .dot.corner {
          animation: corner-bounce 1.6s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.3s);
        }
        .loader-corner-bounce.glow .dot.corner {
          box-shadow:
            0 0 3px currentColor,
            0 0 9px currentColor;
        }
        .loader-corner-bounce.glow.light .dot.corner {
          box-shadow:
            0 0 1px rgb(0 0 0 / 0.2),
            0 0 0 3px rgb(0 0 0 / 0.04);
        }
        @keyframes corner-bounce {
          0%, 100% { opacity: 0.15; }
          15%, 30% { opacity: 1; }
          50% { opacity: 0.15; }
        }
      \`}</style>
      <div className={\`loader-corner-bounce \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 9 }).map((_, i) => {
          const isCorner = i in cornerOrder;
          return <div key={i} className={\`dot \${isCorner ? "corner" : ""}\`} style={{ "--d": cornerOrder[i] ?? 0 }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Arrow March",
    component: ArrowMarch,
    code: `const chaseDelay = {
  10: 0, 11: 1, 12: 2, 13: 3, 14: 4,
  8: 3, 2: 2, 18: 3, 22: 2,
};

export default function ArrowMarch({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-arrow-march {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2px;
          width: 28px;
          height: 28px;
        }
        .loader-arrow-march .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.05;
          transform: scale(0.72);
          transform-origin: center;
        }
        .loader-arrow-march .dot.arrow {
          opacity: 0.16;
          animation: arrow-march-chase 1.2s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.12s);
          will-change: opacity, transform;
        }
        .loader-arrow-march.glow .dot.arrow {
          animation-name: arrow-march-chase-glow;
          will-change: opacity, transform, box-shadow;
        }
        .loader-arrow-march.glow.light .dot.arrow {
          animation-name: arrow-march-chase-light-glow;
        }
        @keyframes arrow-march-chase {
          0%, 100% {
            opacity: 0.16;
            transform: scale(0.72);
          }
          18% {
            opacity: 0.55;
            transform: scale(0.94);
          }
          30%, 46% {
            opacity: 1;
            transform: scale(1.08);
          }
          66% {
            opacity: 0.16;
            transform: scale(0.72);
          }
        }
        @keyframes arrow-march-chase-glow {
          0%, 100% {
            opacity: 0.16;
            transform: scale(0.72);
            box-shadow: 0 0 0 currentColor;
          }
          18% {
            opacity: 0.55;
            transform: scale(0.94);
            box-shadow: 0 0 3px currentColor;
          }
          30%, 46% {
            opacity: 1;
            transform: scale(1.08);
            box-shadow:
              0 0 4px currentColor,
              0 0 10px currentColor;
          }
          66% {
            opacity: 0.16;
            transform: scale(0.72);
            box-shadow: 0 0 2px currentColor;
          }
        }
        @keyframes arrow-march-chase-light-glow {
          0%, 100% {
            opacity: 0.16;
            transform: scale(0.72);
            box-shadow: 0 0 0 currentColor;
          }
          18% {
            opacity: 0.55;
            transform: scale(0.94);
            box-shadow:
              0 0 1px rgb(0 0 0 / 0.2),
              0 0 0 2px rgb(0 0 0 / 0.04);
          }
          30%, 46% {
            opacity: 1;
            transform: scale(1.08);
            box-shadow:
              0 0 2px rgb(0 0 0 / 0.22),
              0 0 0 4px rgb(0 0 0 / 0.05);
          }
          66% {
            opacity: 0.16;
            transform: scale(0.72);
            box-shadow: 0 0 1px rgb(0 0 0 / 0.12);
          }
        }
      \`}</style>
      <div className={\`loader-arrow-march \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 25 }).map((_, i) => {
          const isArrow = i in chaseDelay;
          return <div key={i} className={\`dot \${isArrow ? "arrow" : ""}\`} style={{ "--d": chaseDelay[i] ?? 0 }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Spiral 5x5",
    component: Spiral5x5,
    code: `const spiralOrder = [0,1,2,3,4,9,14,19,24,23,22,21,20,15,10,5,6,7,8,13,18,17,16,11,12];

export default function Spiral5x5({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-spiral-5x5 {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2px;
          width: 28px;
          height: 28px;
        }
        .loader-spiral-5x5 .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.05;
          transform: scale(0.72);
          transform-origin: center;
          animation: spiral-5x5-chase 3s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.1s);
          will-change: opacity, transform;
        }
        .loader-spiral-5x5.glow .dot {
          animation-name: spiral-5x5-chase-glow;
          will-change: opacity, transform, box-shadow;
        }
        .loader-spiral-5x5.glow.light .dot {
          animation-name: spiral-5x5-chase-light-glow;
        }
        @keyframes spiral-5x5-chase {
          0%, 100% { opacity: 0.05; transform: scale(0.72); }
          12% { opacity: 0.6; transform: scale(0.95); }
          20%, 30% { opacity: 1; transform: scale(1.1); }
          50% { opacity: 0.05; transform: scale(0.72); }
        }
        @keyframes spiral-5x5-chase-glow {
          0%, 100% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          12% { opacity: 0.6; transform: scale(0.95); box-shadow: 0 0 3px currentColor; }
          20%, 30% { opacity: 1; transform: scale(1.1); box-shadow: 0 0 4px currentColor, 0 0 10px currentColor; }
          50% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 2px currentColor; }
        }
        @keyframes spiral-5x5-chase-light-glow {
          0%, 100% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          12% { opacity: 0.6; transform: scale(0.95); box-shadow: 0 0 1px rgb(0 0 0 / 0.2), 0 0 0 2px rgb(0 0 0 / 0.04); }
          20%, 30% { opacity: 1; transform: scale(1.1); box-shadow: 0 0 2px rgb(0 0 0 / 0.22), 0 0 0 4px rgb(0 0 0 / 0.05); }
          50% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 1px rgb(0 0 0 / 0.12); }
        }
      \`}</style>
      <div className={\`loader-spiral-5x5 \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 25 }).map((_, i) => (
          <div key={i} className="dot" style={{ "--d": spiralOrder.indexOf(i) }} />
        ))}
      </div>
    </>
  );
}`,
  },
  {
    name: "Hourglass",
    component: Hourglass,
    code: `const hourglassMap = {
  0:0, 1:0, 2:0, 3:0, 4:0,
  6:1, 7:1, 8:1,
  12:2,
  16:3, 17:3, 18:3,
  20:4, 21:4, 22:4, 23:4, 24:4,
};

export default function Hourglass({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-hourglass {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2px;
          width: 28px;
          height: 28px;
        }
        .loader-hourglass .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.05;
          transform: scale(0.72);
          transform-origin: center;
        }
        .loader-hourglass .dot.active {
          opacity: 0.16;
          animation: hourglass-fall 1.8s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.18s);
          will-change: opacity, transform;
        }
        .loader-hourglass.glow .dot.active {
          animation-name: hourglass-fall-glow;
          will-change: opacity, transform, box-shadow;
        }
        .loader-hourglass.glow.light .dot.active {
          animation-name: hourglass-fall-light-glow;
        }
        @keyframes hourglass-fall {
          0%, 100% { opacity: 0.16; transform: scale(0.72); }
          15% { opacity: 0.6; transform: scale(0.94); }
          28%, 42% { opacity: 1; transform: scale(1.08); }
          64% { opacity: 0.16; transform: scale(0.72); }
        }
        @keyframes hourglass-fall-glow {
          0%, 100% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          15% { opacity: 0.6; transform: scale(0.94); box-shadow: 0 0 3px currentColor; }
          28%, 42% { opacity: 1; transform: scale(1.08); box-shadow: 0 0 4px currentColor, 0 0 10px currentColor; }
          64% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 2px currentColor; }
        }
        @keyframes hourglass-fall-light-glow {
          0%, 100% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          15% { opacity: 0.6; transform: scale(0.94); box-shadow: 0 0 1px rgb(0 0 0 / 0.2), 0 0 0 2px rgb(0 0 0 / 0.04); }
          28%, 42% { opacity: 1; transform: scale(1.08); box-shadow: 0 0 2px rgb(0 0 0 / 0.22), 0 0 0 4px rgb(0 0 0 / 0.05); }
          64% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 1px rgb(0 0 0 / 0.12); }
        }
      \`}</style>
      <div className={\`loader-hourglass \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 25 }).map((_, i) => {
          const isActive = i in hourglassMap;
          return <div key={i} className={\`dot \${isActive ? "active" : ""}\`} style={{ "--d": hourglassMap[i] ?? 0 }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "DNA Helix",
    component: DnaHelix,
    code: `const strandA = { 0:0, 6:1, 12:2, 18:3, 24:4 };
const strandB = { 20:0, 16:1, 12:2, 8:3, 4:4 };
const helixMap = { ...strandA, ...strandB };

export default function DnaHelix({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-dna-helix {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2px;
          width: 28px;
          height: 28px;
        }
        .loader-dna-helix .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.05;
          transform: scale(0.72);
          transform-origin: center;
        }
        .loader-dna-helix .dot.strand {
          opacity: 0.16;
          animation: dna-pulse 1.4s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.14s);
          will-change: opacity, transform;
        }
        .loader-dna-helix.glow .dot.strand {
          animation-name: dna-pulse-glow;
          will-change: opacity, transform, box-shadow;
        }
        .loader-dna-helix.glow.light .dot.strand {
          animation-name: dna-pulse-light-glow;
        }
        @keyframes dna-pulse {
          0%, 100% { opacity: 0.16; transform: scale(0.72); }
          18% { opacity: 0.55; transform: scale(0.94); }
          30%, 46% { opacity: 1; transform: scale(1.08); }
          66% { opacity: 0.16; transform: scale(0.72); }
        }
        @keyframes dna-pulse-glow {
          0%, 100% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          18% { opacity: 0.55; transform: scale(0.94); box-shadow: 0 0 3px currentColor; }
          30%, 46% { opacity: 1; transform: scale(1.08); box-shadow: 0 0 4px currentColor, 0 0 10px currentColor; }
          66% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 2px currentColor; }
        }
        @keyframes dna-pulse-light-glow {
          0%, 100% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          18% { opacity: 0.55; transform: scale(0.94); box-shadow: 0 0 1px rgb(0 0 0 / 0.2), 0 0 0 2px rgb(0 0 0 / 0.04); }
          30%, 46% { opacity: 1; transform: scale(1.08); box-shadow: 0 0 2px rgb(0 0 0 / 0.22), 0 0 0 4px rgb(0 0 0 / 0.05); }
          66% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 1px rgb(0 0 0 / 0.12); }
        }
      \`}</style>
      <div className={\`loader-dna-helix \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 25 }).map((_, i) => {
          const isHelix = i in helixMap;
          return <div key={i} className={\`dot \${isHelix ? "strand" : ""}\`} style={{ "--d": helixMap[i] ?? 0 }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Orbit",
    component: Orbit,
    code: `const ringPath = [0,1,2,3,4,9,14,19,24,23,22,21,20,15,10,5];
const orbitDelay = {};
ringPath.forEach((idx, order) => { orbitDelay[idx] = order; });

export default function Orbit({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-orbit {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2px;
          width: 28px;
          height: 28px;
        }
        .loader-orbit .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0;
          transform: scale(0);
          transform-origin: center;
        }
        .loader-orbit .dot.center {
          opacity: 0.55;
          transform: scale(1);
          animation: orbit-center-pulse 2s ease-in-out infinite;
        }
        .loader-orbit .dot.ring {
          animation: orbit-chase 2.2s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.1s);
          will-change: opacity, transform;
        }
        .loader-orbit.glow .dot.ring {
          animation-name: orbit-chase-glow;
          will-change: opacity, transform, box-shadow;
        }
        .loader-orbit.glow .dot.center {
          box-shadow: 0 0 4px currentColor, 0 0 10px currentColor;
        }
        .loader-orbit.glow.light .dot.ring {
          animation-name: orbit-chase-light-glow;
        }
        .loader-orbit.glow.light .dot.center {
          box-shadow: 0 0 2px rgb(0 0 0 / 0.22), 0 0 0 4px rgb(0 0 0 / 0.05);
        }
        @keyframes orbit-center-pulse {
          0%, 100% { opacity: 0.4; transform: scale(0.9); }
          50% { opacity: 0.7; transform: scale(1.05); }
        }
        @keyframes orbit-chase {
          0%, 100% { opacity: 0.05; transform: scale(0.72); }
          8% { opacity: 0.4; transform: scale(0.88); }
          14%, 22% { opacity: 1; transform: scale(1.12); }
          36% { opacity: 0.05; transform: scale(0.72); }
        }
        @keyframes orbit-chase-glow {
          0%, 100% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          8% { opacity: 0.4; transform: scale(0.88); box-shadow: 0 0 3px currentColor; }
          14%, 22% { opacity: 1; transform: scale(1.12); box-shadow: 0 0 4px currentColor, 0 0 10px currentColor; }
          36% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 2px currentColor; }
        }
        @keyframes orbit-chase-light-glow {
          0%, 100% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          8% { opacity: 0.4; transform: scale(0.88); box-shadow: 0 0 1px rgb(0 0 0 / 0.2), 0 0 0 2px rgb(0 0 0 / 0.04); }
          14%, 22% { opacity: 1; transform: scale(1.12); box-shadow: 0 0 2px rgb(0 0 0 / 0.22), 0 0 0 4px rgb(0 0 0 / 0.05); }
          36% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 1px rgb(0 0 0 / 0.12); }
        }
      \`}</style>
      <div className={\`loader-orbit \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 25 }).map((_, i) => {
          const isRing = i in orbitDelay;
          const isCenter = i === 12;
          return <div key={i} className={\`dot \${isRing ? "ring" : ""} \${isCenter ? "center" : ""}\`} style={{ "--d": orbitDelay[i] ?? 0 }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Ripple",
    component: Ripple,
    code: `export default function Ripple({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-ripple {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2px;
          width: 28px;
          height: 28px;
        }
        .loader-ripple .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.05;
          transform: scale(0.72);
          transform-origin: center;
          animation: ripple-expand 1.8s ease-out infinite;
          animation-delay: calc(var(--d) * 0.18s);
          will-change: opacity, transform;
        }
        .loader-ripple.glow .dot {
          animation-name: ripple-expand-glow;
          will-change: opacity, transform, box-shadow;
        }
        .loader-ripple.glow.light .dot {
          animation-name: ripple-expand-light-glow;
        }
        @keyframes ripple-expand {
          0%, 100% { opacity: 0.05; transform: scale(0.72); }
          20% { opacity: 0.7; transform: scale(0.96); }
          35%, 45% { opacity: 1; transform: scale(1.12); }
          70% { opacity: 0.05; transform: scale(0.72); }
        }
        @keyframes ripple-expand-glow {
          0%, 100% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          20% { opacity: 0.7; transform: scale(0.96); box-shadow: 0 0 3px currentColor; }
          35%, 45% { opacity: 1; transform: scale(1.12); box-shadow: 0 0 4px currentColor, 0 0 10px currentColor; }
          70% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 2px currentColor; }
        }
        @keyframes ripple-expand-light-glow {
          0%, 100% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          20% { opacity: 0.7; transform: scale(0.96); box-shadow: 0 0 1px rgb(0 0 0 / 0.2), 0 0 0 2px rgb(0 0 0 / 0.04); }
          35%, 45% { opacity: 1; transform: scale(1.12); box-shadow: 0 0 2px rgb(0 0 0 / 0.22), 0 0 0 4px rgb(0 0 0 / 0.05); }
          70% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 1px rgb(0 0 0 / 0.12); }
        }
      \`}</style>
      <div className={\`loader-ripple \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 25 }).map((_, i) => {
          const row = Math.floor(i / 5);
          const col = i % 5;
          const dist = Math.abs(row - 2) + Math.abs(col - 2);
          return <div key={i} className="dot" style={{ "--d": dist }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Constellation",
    component: Constellation,
    code: `const constellationMap = {
  12:0,
  6:1, 8:1, 16:1, 18:1,
  0:2, 4:2, 20:2, 24:2,
};

export default function Constellation({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-constellation {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2px;
          width: 28px;
          height: 28px;
        }
        .loader-constellation .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.05;
          transform: scale(0.72);
          transform-origin: center;
        }
        .loader-constellation .dot.star {
          opacity: 0.16;
          animation: constellation-twinkle 1.6s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.2s);
          will-change: opacity, transform;
        }
        .loader-constellation.glow .dot.star {
          animation-name: constellation-twinkle-glow;
          will-change: opacity, transform, box-shadow;
        }
        .loader-constellation.glow.light .dot.star {
          animation-name: constellation-twinkle-light-glow;
        }
        @keyframes constellation-twinkle {
          0%, 100% { opacity: 0.16; transform: scale(0.72); }
          15% { opacity: 0.5; transform: scale(0.92); }
          28%, 44% { opacity: 1; transform: scale(1.15); }
          65% { opacity: 0.16; transform: scale(0.72); }
        }
        @keyframes constellation-twinkle-glow {
          0%, 100% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          15% { opacity: 0.5; transform: scale(0.92); box-shadow: 0 0 3px currentColor; }
          28%, 44% { opacity: 1; transform: scale(1.15); box-shadow: 0 0 5px currentColor, 0 0 12px currentColor; }
          65% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 2px currentColor; }
        }
        @keyframes constellation-twinkle-light-glow {
          0%, 100% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          15% { opacity: 0.5; transform: scale(0.92); box-shadow: 0 0 1px rgb(0 0 0 / 0.2), 0 0 0 2px rgb(0 0 0 / 0.04); }
          28%, 44% { opacity: 1; transform: scale(1.15); box-shadow: 0 0 2px rgb(0 0 0 / 0.22), 0 0 0 4px rgb(0 0 0 / 0.05); }
          65% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 1px rgb(0 0 0 / 0.12); }
        }
      \`}</style>
      <div className={\`loader-constellation \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 25 }).map((_, i) => {
          const isActive = i in constellationMap;
          return <div key={i} className={\`dot \${isActive ? "star" : ""}\`} style={{ "--d": constellationMap[i] ?? 0 }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Vortex",
    component: Vortex,
    code: `const outerCCW = [0,5,10,15,20,21,22,23,24,19,14,9,4,3,2,1];
const innerCCW = [6,11,16,17,18,13,8,7];
const vortexDelay = {};
outerCCW.forEach((idx, o) => { vortexDelay[idx] = o; });
innerCCW.forEach((idx, o) => { vortexDelay[idx] = 16 + o; });
vortexDelay[12] = 24;

export default function Vortex({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-vortex {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2px;
          width: 28px;
          height: 28px;
        }
        .loader-vortex .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.05;
          transform: scale(0.72);
          transform-origin: center;
          animation: vortex-pull 3.6s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.1s);
          will-change: opacity, transform;
        }
        .loader-vortex.glow .dot {
          animation-name: vortex-pull-glow;
          will-change: opacity, transform, box-shadow;
        }
        .loader-vortex.glow.light .dot {
          animation-name: vortex-pull-light-glow;
        }
        @keyframes vortex-pull {
          0%, 100% { opacity: 0.05; transform: scale(0.72); }
          10% { opacity: 0.5; transform: scale(0.92); }
          18%, 26% { opacity: 1; transform: scale(1.1); }
          44% { opacity: 0.05; transform: scale(0.72); }
        }
        @keyframes vortex-pull-glow {
          0%, 100% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          10% { opacity: 0.5; transform: scale(0.92); box-shadow: 0 0 3px currentColor; }
          18%, 26% { opacity: 1; transform: scale(1.1); box-shadow: 0 0 4px currentColor, 0 0 10px currentColor; }
          44% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 2px currentColor; }
        }
        @keyframes vortex-pull-light-glow {
          0%, 100% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          10% { opacity: 0.5; transform: scale(0.92); box-shadow: 0 0 1px rgb(0 0 0 / 0.2), 0 0 0 2px rgb(0 0 0 / 0.04); }
          18%, 26% { opacity: 1; transform: scale(1.1); box-shadow: 0 0 2px rgb(0 0 0 / 0.22), 0 0 0 4px rgb(0 0 0 / 0.05); }
          44% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 1px rgb(0 0 0 / 0.12); }
        }
      \`}</style>
      <div className={\`loader-vortex \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 25 }).map((_, i) => (
          <div key={i} className="dot" style={{ "--d": vortexDelay[i] ?? 0 }} />
        ))}
      </div>
    </>
  );
}`,
  },
  {
    name: "Snake 5x5",
    component: Radar,
    code: `const snakePath = [0,1,2,3,4,9,8,7,6,5,10,11,12,13,14,19,18,17,16,15,20,21,22,23,24];
const snakeDelay = {};
snakePath.forEach((idx, o) => { snakeDelay[idx] = o; });

export default function Snake5x5({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-snake-5x5 {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2px;
          width: 28px;
          height: 28px;
        }
        .loader-snake-5x5 .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.05;
          transform: scale(0.72);
          transform-origin: center;
          animation: snake-5x5-trace 3.2s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.09s);
          will-change: opacity, transform;
        }
        .loader-snake-5x5.glow .dot {
          animation-name: snake-5x5-trace-glow;
          will-change: opacity, transform, box-shadow;
        }
        .loader-snake-5x5.glow.light .dot {
          animation-name: snake-5x5-trace-light-glow;
        }
        @keyframes snake-5x5-trace {
          0%, 100% { opacity: 0.05; transform: scale(0.72); }
          6% { opacity: 0.6; transform: scale(0.95); }
          10%, 16% { opacity: 1; transform: scale(1.1); }
          30% { opacity: 0.05; transform: scale(0.72); }
        }
        @keyframes snake-5x5-trace-glow {
          0%, 100% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          6% { opacity: 0.6; transform: scale(0.95); box-shadow: 0 0 3px currentColor; }
          10%, 16% { opacity: 1; transform: scale(1.1); box-shadow: 0 0 4px currentColor, 0 0 10px currentColor; }
          30% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 2px currentColor; }
        }
        @keyframes snake-5x5-trace-light-glow {
          0%, 100% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          6% { opacity: 0.6; transform: scale(0.95); box-shadow: 0 0 1px rgb(0 0 0 / 0.2), 0 0 0 2px rgb(0 0 0 / 0.04); }
          10%, 16% { opacity: 1; transform: scale(1.1); box-shadow: 0 0 2px rgb(0 0 0 / 0.22), 0 0 0 4px rgb(0 0 0 / 0.05); }
          30% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 1px rgb(0 0 0 / 0.12); }
        }
      \`}</style>
      <div className={\`loader-snake-5x5 \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 25 }).map((_, i) => (
          <div key={i} className="dot" style={{ "--d": snakeDelay[i] ?? 0 }} />
        ))}
      </div>
    </>
  );
}`,
  },
  {
    name: "Waveform",
    component: Waveform,
    code: `export default function Waveform({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-waveform {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2px;
          width: 28px;
          height: 28px;
        }
        .loader-waveform .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.05;
          transform: scale(0.72);
          transform-origin: center;
          animation: waveform-bounce 2s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.08s);
          will-change: opacity, transform;
        }
        .loader-waveform.glow .dot {
          animation-name: waveform-bounce-glow;
          will-change: opacity, transform, box-shadow;
        }
        .loader-waveform.glow.light .dot {
          animation-name: waveform-bounce-light-glow;
        }
        @keyframes waveform-bounce {
          0%, 100% { opacity: 0.05; transform: scale(0.72); }
          16% { opacity: 0.6; transform: scale(0.95); }
          26%, 36% { opacity: 1; transform: scale(1.1); }
          56% { opacity: 0.05; transform: scale(0.72); }
        }
        @keyframes waveform-bounce-glow {
          0%, 100% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          16% { opacity: 0.6; transform: scale(0.95); box-shadow: 0 0 3px currentColor; }
          26%, 36% { opacity: 1; transform: scale(1.1); box-shadow: 0 0 4px currentColor, 0 0 10px currentColor; }
          56% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 2px currentColor; }
        }
        @keyframes waveform-bounce-light-glow {
          0%, 100% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          16% { opacity: 0.6; transform: scale(0.95); box-shadow: 0 0 1px rgb(0 0 0 / 0.2), 0 0 0 2px rgb(0 0 0 / 0.04); }
          26%, 36% { opacity: 1; transform: scale(1.1); box-shadow: 0 0 2px rgb(0 0 0 / 0.22), 0 0 0 4px rgb(0 0 0 / 0.05); }
          56% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 1px rgb(0 0 0 / 0.12); }
        }
      \`}</style>
      <div className={\`loader-waveform \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 25 }).map((_, i) => {
          const row = Math.floor(i / 5);
          const col = i % 5;
          const d = col * 3 + Math.abs(row - 2);
          return <div key={i} className="dot" style={{ "--d": d }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Meteor",
    component: Meteor,
    code: `const meteorMap = { 4:0, 8:1, 12:2, 16:3, 20:4 };

export default function Meteor({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-meteor {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2px;
          width: 28px;
          height: 28px;
        }
        .loader-meteor .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.05;
          transform: scale(0.72);
          transform-origin: center;
        }
        .loader-meteor .dot.trail {
          opacity: 0.16;
          animation: meteor-fall 1.2s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.1s);
          will-change: opacity, transform;
        }
        .loader-meteor.glow .dot.trail {
          animation-name: meteor-fall-glow;
          will-change: opacity, transform, box-shadow;
        }
        .loader-meteor.glow.light .dot.trail {
          animation-name: meteor-fall-light-glow;
        }
        @keyframes meteor-fall {
          0%, 100% { opacity: 0.16; transform: scale(0.72); }
          14% { opacity: 0.7; transform: scale(1); }
          24%, 36% { opacity: 1; transform: scale(1.18); }
          56% { opacity: 0.16; transform: scale(0.72); }
        }
        @keyframes meteor-fall-glow {
          0%, 100% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          14% { opacity: 0.7; transform: scale(1); box-shadow: 0 0 3px currentColor; }
          24%, 36% { opacity: 1; transform: scale(1.18); box-shadow: 0 0 5px currentColor, 0 0 12px currentColor; }
          56% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 2px currentColor; }
        }
        @keyframes meteor-fall-light-glow {
          0%, 100% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          14% { opacity: 0.7; transform: scale(1); box-shadow: 0 0 1px rgb(0 0 0 / 0.2), 0 0 0 2px rgb(0 0 0 / 0.04); }
          24%, 36% { opacity: 1; transform: scale(1.18); box-shadow: 0 0 2px rgb(0 0 0 / 0.22), 0 0 0 4px rgb(0 0 0 / 0.05); }
          56% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 1px rgb(0 0 0 / 0.12); }
        }
      \`}</style>
      <div className={\`loader-meteor \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 25 }).map((_, i) => {
          const isActive = i in meteorMap;
          return <div key={i} className={\`dot \${isActive ? "trail" : ""}\`} style={{ "--d": meteorMap[i] ?? 0 }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Crosshair",
    component: Crosshair,
    code: `const crosshairMap = { 12:0, 7:1, 11:1, 13:1, 17:1, 2:2, 10:2, 14:2, 22:2 };

export default function Crosshair({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-crosshair {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2px;
          width: 28px;
          height: 28px;
        }
        .loader-crosshair .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.05;
          transform: scale(0.72);
          transform-origin: center;
        }
        .loader-crosshair .dot.axis {
          opacity: 0.16;
          animation: crosshair-ping 1.4s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.18s);
          will-change: opacity, transform;
        }
        .loader-crosshair.glow .dot.axis {
          animation-name: crosshair-ping-glow;
          will-change: opacity, transform, box-shadow;
        }
        .loader-crosshair.glow.light .dot.axis {
          animation-name: crosshair-ping-light-glow;
        }
        @keyframes crosshair-ping {
          0%, 100% { opacity: 0.16; transform: scale(0.72); }
          18% { opacity: 0.6; transform: scale(0.94); }
          30%, 46% { opacity: 1; transform: scale(1.1); }
          66% { opacity: 0.16; transform: scale(0.72); }
        }
        @keyframes crosshair-ping-glow {
          0%, 100% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          18% { opacity: 0.6; transform: scale(0.94); box-shadow: 0 0 3px currentColor; }
          30%, 46% { opacity: 1; transform: scale(1.1); box-shadow: 0 0 4px currentColor, 0 0 10px currentColor; }
          66% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 2px currentColor; }
        }
        @keyframes crosshair-ping-light-glow {
          0%, 100% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          18% { opacity: 0.6; transform: scale(0.94); box-shadow: 0 0 1px rgb(0 0 0 / 0.2), 0 0 0 2px rgb(0 0 0 / 0.04); }
          30%, 46% { opacity: 1; transform: scale(1.1); box-shadow: 0 0 2px rgb(0 0 0 / 0.22), 0 0 0 4px rgb(0 0 0 / 0.05); }
          66% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 1px rgb(0 0 0 / 0.12); }
        }
      \`}</style>
      <div className={\`loader-crosshair \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 25 }).map((_, i) => {
          const isActive = i in crosshairMap;
          return <div key={i} className={\`dot \${isActive ? "axis" : ""}\`} style={{ "--d": crosshairMap[i] ?? 0 }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Galaxy",
    component: Galaxy,
    code: `const galaxyPath = [0,1,7,12,17,23,24];
const galaxyMirror = [4,3,7,12,17,21,20];
const galaxyDelay = {};
galaxyPath.forEach((idx, o) => { galaxyDelay[idx] = o; });
galaxyMirror.forEach((idx, o) => { if (!(idx in galaxyDelay)) galaxyDelay[idx] = o; });

export default function Galaxy({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-galaxy {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2px;
          width: 28px;
          height: 28px;
        }
        .loader-galaxy .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.05;
          transform: scale(0.72);
          transform-origin: center;
        }
        .loader-galaxy .dot.arm {
          opacity: 0.16;
          animation: galaxy-swirl 1.6s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.14s);
          will-change: opacity, transform;
        }
        .loader-galaxy.glow .dot.arm {
          animation-name: galaxy-swirl-glow;
          will-change: opacity, transform, box-shadow;
        }
        .loader-galaxy.glow.light .dot.arm {
          animation-name: galaxy-swirl-light-glow;
        }
        @keyframes galaxy-swirl {
          0%, 100% { opacity: 0.16; transform: scale(0.72); }
          16% { opacity: 0.55; transform: scale(0.92); }
          28%, 42% { opacity: 1; transform: scale(1.1); }
          64% { opacity: 0.16; transform: scale(0.72); }
        }
        @keyframes galaxy-swirl-glow {
          0%, 100% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          16% { opacity: 0.55; transform: scale(0.92); box-shadow: 0 0 3px currentColor; }
          28%, 42% { opacity: 1; transform: scale(1.1); box-shadow: 0 0 4px currentColor, 0 0 10px currentColor; }
          64% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 2px currentColor; }
        }
        @keyframes galaxy-swirl-light-glow {
          0%, 100% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          16% { opacity: 0.55; transform: scale(0.92); box-shadow: 0 0 1px rgb(0 0 0 / 0.2), 0 0 0 2px rgb(0 0 0 / 0.04); }
          28%, 42% { opacity: 1; transform: scale(1.1); box-shadow: 0 0 2px rgb(0 0 0 / 0.22), 0 0 0 4px rgb(0 0 0 / 0.05); }
          64% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 1px rgb(0 0 0 / 0.12); }
        }
      \`}</style>
      <div className={\`loader-galaxy \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 25 }).map((_, i) => {
          const isActive = i in galaxyDelay;
          return <div key={i} className={\`dot \${isActive ? "arm" : ""}\`} style={{ "--d": galaxyDelay[i] ?? 0 }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Lightning",
    component: Lightning,
    code: `const lightningMap = { 2:0, 6:1, 12:2, 18:3, 22:4 };

export default function Lightning({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-lightning {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2px;
          width: 28px;
          height: 28px;
        }
        .loader-lightning .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.05;
          transform: scale(0.72);
          transform-origin: center;
        }
        .loader-lightning .dot.bolt {
          opacity: 0.16;
          animation: lightning-strike 1s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.08s);
          will-change: opacity, transform;
        }
        .loader-lightning.glow .dot.bolt {
          animation-name: lightning-strike-glow;
          will-change: opacity, transform, box-shadow;
        }
        .loader-lightning.glow.light .dot.bolt {
          animation-name: lightning-strike-light-glow;
        }
        @keyframes lightning-strike {
          0%, 100% { opacity: 0.16; transform: scale(0.72); }
          10% { opacity: 0.8; transform: scale(1.05); }
          18%, 30% { opacity: 1; transform: scale(1.2); }
          50% { opacity: 0.16; transform: scale(0.72); }
        }
        @keyframes lightning-strike-glow {
          0%, 100% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          10% { opacity: 0.8; transform: scale(1.05); box-shadow: 0 0 4px currentColor; }
          18%, 30% { opacity: 1; transform: scale(1.2); box-shadow: 0 0 6px currentColor, 0 0 14px currentColor; }
          50% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 2px currentColor; }
        }
        @keyframes lightning-strike-light-glow {
          0%, 100% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          10% { opacity: 0.8; transform: scale(1.05); box-shadow: 0 0 1px rgb(0 0 0 / 0.2), 0 0 0 2px rgb(0 0 0 / 0.04); }
          18%, 30% { opacity: 1; transform: scale(1.2); box-shadow: 0 0 3px rgb(0 0 0 / 0.25), 0 0 0 5px rgb(0 0 0 / 0.06); }
          50% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 1px rgb(0 0 0 / 0.12); }
        }
      \`}</style>
      <div className={\`loader-lightning \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 25 }).map((_, i) => {
          const isActive = i in lightningMap;
          return <div key={i} className={\`dot \${isActive ? "bolt" : ""}\`} style={{ "--d": lightningMap[i] ?? 0 }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Bloom",
    component: Bloom,
    code: `export default function Bloom({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-bloom {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2px;
          width: 28px;
          height: 28px;
        }
        .loader-bloom .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.05;
          transform: scale(0.72);
          transform-origin: center;
          animation: bloom-open 1.6s ease-out infinite;
          animation-delay: calc(var(--d) * 0.22s);
          will-change: opacity, transform;
        }
        .loader-bloom.glow .dot {
          animation-name: bloom-open-glow;
          will-change: opacity, transform, box-shadow;
        }
        .loader-bloom.glow.light .dot {
          animation-name: bloom-open-light-glow;
        }
        @keyframes bloom-open {
          0%, 100% { opacity: 0.05; transform: scale(0.72); }
          22% { opacity: 0.7; transform: scale(0.96); }
          36%, 48% { opacity: 1; transform: scale(1.14); }
          72% { opacity: 0.05; transform: scale(0.72); }
        }
        @keyframes bloom-open-glow {
          0%, 100% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          22% { opacity: 0.7; transform: scale(0.96); box-shadow: 0 0 3px currentColor; }
          36%, 48% { opacity: 1; transform: scale(1.14); box-shadow: 0 0 5px currentColor, 0 0 12px currentColor; }
          72% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 2px currentColor; }
        }
        @keyframes bloom-open-light-glow {
          0%, 100% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          22% { opacity: 0.7; transform: scale(0.96); box-shadow: 0 0 1px rgb(0 0 0 / 0.2), 0 0 0 2px rgb(0 0 0 / 0.04); }
          36%, 48% { opacity: 1; transform: scale(1.14); box-shadow: 0 0 2px rgb(0 0 0 / 0.22), 0 0 0 4px rgb(0 0 0 / 0.05); }
          72% { opacity: 0.05; transform: scale(0.72); box-shadow: 0 0 1px rgb(0 0 0 / 0.12); }
        }
      \`}</style>
      <div className={\`loader-bloom \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 25 }).map((_, i) => {
          const row = Math.floor(i / 5);
          const col = i % 5;
          const dist = Math.max(Math.abs(row - 2), Math.abs(col - 2));
          return <div key={i} className="dot" style={{ "--d": dist }} />;
        })}
      </div>
    </>
  );
}`,
  },
  {
    name: "Chevron",
    component: Chevron,
    code: `const chevronMap = { 5:0,10:0,15:0, 1:1,6:1,11:1,16:1,21:1, 2:2,7:2,12:2,17:2,22:2, 8:3,13:3,18:3, 14:4 };

export default function Chevron({ glow = false, tone = "dark" } = {}) {
  return (
    <>
      <style>{\`
        .loader-chevron {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2px;
          width: 28px;
          height: 28px;
        }
        .loader-chevron .dot {
          aspect-ratio: 1;
          border-radius: 50%;
          background-color: currentColor;
          opacity: 0.05;
          transform: scale(0.72);
          transform-origin: center;
        }
        .loader-chevron .dot.chev {
          opacity: 0.16;
          animation: chevron-chase 1.2s ease-in-out infinite;
          animation-delay: calc(var(--d) * 0.12s);
          will-change: opacity, transform;
        }
        .loader-chevron.glow .dot.chev {
          animation-name: chevron-chase-glow;
          will-change: opacity, transform, box-shadow;
        }
        .loader-chevron.glow.light .dot.chev {
          animation-name: chevron-chase-light-glow;
        }
        @keyframes chevron-chase {
          0%, 100% { opacity: 0.16; transform: scale(0.72); }
          18% { opacity: 0.55; transform: scale(0.94); }
          30%, 46% { opacity: 1; transform: scale(1.08); }
          66% { opacity: 0.16; transform: scale(0.72); }
        }
        @keyframes chevron-chase-glow {
          0%, 100% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          18% { opacity: 0.55; transform: scale(0.94); box-shadow: 0 0 3px currentColor; }
          30%, 46% { opacity: 1; transform: scale(1.08); box-shadow: 0 0 4px currentColor, 0 0 10px currentColor; }
          66% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 2px currentColor; }
        }
        @keyframes chevron-chase-light-glow {
          0%, 100% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 0 currentColor; }
          18% { opacity: 0.55; transform: scale(0.94); box-shadow: 0 0 1px rgb(0 0 0 / 0.2), 0 0 0 2px rgb(0 0 0 / 0.04); }
          30%, 46% { opacity: 1; transform: scale(1.08); box-shadow: 0 0 2px rgb(0 0 0 / 0.22), 0 0 0 4px rgb(0 0 0 / 0.05); }
          66% { opacity: 0.16; transform: scale(0.72); box-shadow: 0 0 1px rgb(0 0 0 / 0.12); }
        }
      \`}</style>
      <div className={\`loader-chevron \${glow ? "glow" : ""} \${tone === "light" ? "light" : ""}\`}>
        {Array.from({ length: 25 }).map((_, i) => {
          const isActive = i in chevronMap;
          return <div key={i} className={\`dot \${isActive ? "chev" : ""}\`} style={{ "--d": chevronMap[i] ?? 0 }} />;
        })}
      </div>
    </>
  );
}`,
  },
];
