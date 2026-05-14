import "./ArrowRight.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// Columns move left to right: col index = i % 3
export default function ArrowRight({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-arrow-right", glow, tone)}>
      {Array.from({ length: 9 }).map((_, i) => {
        const row = Math.floor(i / 3);
        const col = i % 3;
        // Arrow shape: only show dots that form a right arrow
        // col0: row1, col1: row0,row1,row2, col2: row1
        // Delay based on column
        const isArrow = (col === 0 && row === 1) || col === 1 || (col === 2 && row === 1);
        return (
          <div
            key={i}
            className={`dot ${isArrow ? "arrow" : ""}`}
            style={{ "--d": col } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
