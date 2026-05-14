import "./Spiral5x5.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// 5x5 clockwise spiral path from outer top-left inward to center:
//  0  1  2  3  4
// 15 16 17 18  5
// 14 23 24 19  6
// 13 22 21 20  7
// 12 11 10  9  8
const spiralOrder = [
  0, 1, 2, 3, 4, 9, 14, 19, 24, 23, 22, 21, 20, 15, 10, 5, 6, 7, 8, 13, 18,
  17, 16, 11, 12,
];

export default function Spiral5x5({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-spiral-5x5", glow, tone)}>
      {Array.from({ length: 25 }).map((_, i) => (
        <div
          key={i}
          className="dot"
          style={{ "--d": spiralOrder.indexOf(i) } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
