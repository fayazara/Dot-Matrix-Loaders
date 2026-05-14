import "./ArrowDown.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

export default function ArrowDown({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-arrow-down", glow, tone)}>
      {Array.from({ length: 9 }).map((_, i) => {
        const row = Math.floor(i / 3);
        const col = i % 3;
        // Down arrow: row0: col1, row1: col0,col1,col2, row2: col1
        const isArrow = (row === 0 && col === 1) || row === 1 || (row === 2 && col === 1);
        return (
          <div
            key={i}
            className={`dot ${isArrow ? "arrow" : ""}`}
            style={{ "--d": row } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
