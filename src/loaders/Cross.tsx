import "./Cross.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

export default function Cross({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-cross", glow, tone)}>
      {Array.from({ length: 9 }).map((_, i) => {
        const row = Math.floor(i / 3);
        const col = i % 3;
        // Cross = center row + center column
        const isCross = row === 1 || col === 1;
        const dist = Math.abs(row - 1) + Math.abs(col - 1);
        return (
          <div
            key={i}
            className={`dot ${isCross ? "cross" : ""}`}
            style={{ "--d": dist } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
