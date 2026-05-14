import "./Galaxy.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// 5x5 Galaxy: S-shaped spiral arm, like a barred spiral galaxy.
// Two arms sweep through the grid creating a whirlpool shape.
//
// Arm path (S-curve through grid):
//  >  >  .  .  .     0, 1
//  .  .  >  .  .     7
//  .  .  >  .  .     12
//  .  .  >  .  .     17
//  .  .  .  >  >     23, 24
//
// Plus the mirror arm:
//  .  .  .  >  >     3, 4
//  .  .  >  .  .     7 (shared)
//  .  .  >  .  .     12 (shared)
//  .  .  >  .  .     17 (shared)
//  >  >  .  .  .     20, 21
const galaxyPath = [0, 1, 7, 12, 17, 23, 24];
const galaxyMirror = [4, 3, 7, 12, 17, 21, 20];

const galaxyDelay: Record<number, number> = {};
galaxyPath.forEach((idx, order) => {
  galaxyDelay[idx] = order;
});
galaxyMirror.forEach((idx, order) => {
  if (!(idx in galaxyDelay)) {
    galaxyDelay[idx] = order;
  }
});

export default function Galaxy({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-galaxy", glow, tone)}>
      {Array.from({ length: 25 }).map((_, i) => {
        const isActive = i in galaxyDelay;
        return (
          <div
            key={i}
            className={`dot ${isActive ? "arm" : ""}`}
            style={{ "--d": galaxyDelay[i] ?? 0 } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
