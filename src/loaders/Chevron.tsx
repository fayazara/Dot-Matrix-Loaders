import "./Chevron.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// 5x5 Chevron: filled right-pointing chevron/label shape.
//
// .  >  >  .  .     indices 1, 2
// >  >  >  >  .     indices 5, 6, 7, 8
// >  >  >  >  >     indices 10,11,12,13,14
// >  >  >  >  .     indices 15,16,17,18
// .  >  >  .  .     indices 21,22
//
// Chase delay: column-based sweep left-to-right
const chevronMap: Record<number, number> = {
  // col 0
  5: 0, 10: 0, 15: 0,
  // col 1
  1: 1, 6: 1, 11: 1, 16: 1, 21: 1,
  // col 2
  2: 2, 7: 2, 12: 2, 17: 2, 22: 2,
  // col 3
  8: 3, 13: 3, 18: 3,
  // col 4 (tip)
  14: 4,
};

export default function Chevron({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-chevron", glow, tone)}>
      {Array.from({ length: 25 }).map((_, i) => {
        const isActive = i in chevronMap;
        return (
          <div
            key={i}
            className={`dot ${isActive ? "chev" : ""}`}
            style={{ "--d": chevronMap[i] ?? 0 } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
