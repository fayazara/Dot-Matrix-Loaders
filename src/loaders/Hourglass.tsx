import "./Hourglass.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// 5x5 hourglass shape:
// > > > > >     row 0: full
// . > > > .     row 1: cols 1-3
// . . > . .     row 2: col 2 (pinch)
// . > > > .     row 3: cols 1-3
// > > > > >     row 4: full
//
// Sand-fall delay: top-to-bottom sweep
const hourglassMap: Record<number, number> = {
  0: 0, 1: 0, 2: 0, 3: 0, 4: 0,
  6: 1, 7: 1, 8: 1,
  12: 2,
  16: 3, 17: 3, 18: 3,
  20: 4, 21: 4, 22: 4, 23: 4, 24: 4,
};

export default function Hourglass({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-hourglass", glow, tone)}>
      {Array.from({ length: 25 }).map((_, i) => {
        const isActive = i in hourglassMap;
        return (
          <div
            key={i}
            className={`dot ${isActive ? "active" : ""}`}
            style={{ "--d": hourglassMap[i] ?? 0 } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
