import "./Bloom.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// 5x5 Bloom: diamond/flower petals that bloom outward in layers.
// Uses Chebyshev distance (max of |row-2|, |col-2|) instead of Manhattan.
// This creates square-shaped concentric rings:
//
// Ring 0 (center): index 12
// Ring 1 (inner square): 6,7,8,11,13,16,17,18
// Ring 2 (outer square): 0,1,2,3,4,5,9,10,14,15,19,20,21,22,23,24

export default function Bloom({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-bloom", glow, tone)}>
      {Array.from({ length: 25 }).map((_, i) => {
        const row = Math.floor(i / 5);
        const col = i % 5;
        const dist = Math.max(Math.abs(row - 2), Math.abs(col - 2));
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
