import "./Radar.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// 5x5 Snake: boustrophedon zigzag path through all 25 dots.
// Row 0: left-to-right  → 0, 1, 2, 3, 4
// Row 1: right-to-left  → 9, 8, 7, 6, 5
// Row 2: left-to-right  → 10,11,12,13,14
// Row 3: right-to-left  → 19,18,17,16,15
// Row 4: left-to-right  → 20,21,22,23,24
const snakePath = [
  0, 1, 2, 3, 4,
  9, 8, 7, 6, 5,
  10, 11, 12, 13, 14,
  19, 18, 17, 16, 15,
  20, 21, 22, 23, 24,
];

const snakeDelay: Record<number, number> = {};
snakePath.forEach((idx, order) => {
  snakeDelay[idx] = order;
});

export default function Radar({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-snake-5x5", glow, tone)}>
      {Array.from({ length: 25 }).map((_, i) => (
        <div
          key={i}
          className="dot"
          style={{ "--d": snakeDelay[i] } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
