import "./Vortex.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// 5x5 Vortex: counter-clockwise outer ring + inner ring pulling toward center.
// Two concentric rings spiraling inward like a whirlpool.
//
// Outer ring (CCW from top-left): 16 dots
// 0,1,2,3,4 → 9,14,19,24 → 23,22,21,20 → 15,10,5
//
// Inner ring (CCW from inner top-left): 8 dots
// 6,7,8 → 13,18 → 17,16 → 11
//
// Center: 12
//
// Delays stagger the outer ring first, then inner ring continues, then center fires last.
const outerRingCCW = [0, 5, 10, 15, 20, 21, 22, 23, 24, 19, 14, 9, 4, 3, 2, 1];
const innerRingCCW = [6, 11, 16, 17, 18, 13, 8, 7];

const vortexDelay: Record<number, number> = {};
outerRingCCW.forEach((idx, order) => {
  vortexDelay[idx] = order;
});
innerRingCCW.forEach((idx, order) => {
  vortexDelay[idx] = 16 + order; // continue after outer ring
});
vortexDelay[12] = 24; // center fires last

export default function Vortex({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-vortex", glow, tone)}>
      {Array.from({ length: 25 }).map((_, i) => (
        <div
          key={i}
          className="dot"
          style={{ "--d": vortexDelay[i] ?? 0 } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
