import "./Ripple.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// 5x5 Ripple: concentric diamond rings pulsing outward from center.
// Manhattan distance from center (2,2):
//
//  4  3  2  3  4
//  3  2  1  2  3
//  2  1  0  1  2
//  3  2  1  2  3
//  4  3  2  3  4

export default function Ripple({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-ripple", glow, tone)}>
      {Array.from({ length: 25 }).map((_, i) => {
        const row = Math.floor(i / 5);
        const col = i % 5;
        const dist = Math.abs(row - 2) + Math.abs(col - 2);
        return (
          <div
            key={i}
            className="dot"
            style={{ "--d": dist } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
