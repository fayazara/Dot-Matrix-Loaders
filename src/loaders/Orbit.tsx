import "./Orbit.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// 5x5 Orbit: a "satellite" chases around the full outer ring (16 dots)
// while the center dot glows steadily.
//
// Outer ring path (clockwise from top-left):
//  0   1   2   3   4
// 15   .   .   .   5
// 14   .  [C]  .   6
// 13   .   .   .   7
// 12  11  10   9   8
//
// Grid indices on the ring:
// 0,1,2,3,4, 9,14,19,24, 23,22,21,20, 15,10,5
const ringPath = [0, 1, 2, 3, 4, 9, 14, 19, 24, 23, 22, 21, 20, 15, 10, 5];

const orbitDelay: Record<number, number> = {};
ringPath.forEach((idx, order) => {
  orbitDelay[idx] = order;
});

const CENTER = 12;

export default function Orbit({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-orbit", glow, tone)}>
      {Array.from({ length: 25 }).map((_, i) => {
        const isRing = i in orbitDelay;
        const isCenter = i === CENTER;
        return (
          <div
            key={i}
            className={`dot ${isRing ? "ring" : ""} ${isCenter ? "center" : ""}`}
            style={{ "--d": orbitDelay[i] ?? 0 } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
