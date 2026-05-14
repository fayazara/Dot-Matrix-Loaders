import "./Diamond.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

export default function Diamond({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-diamond", glow, tone)}>
      {Array.from({ length: 9 }).map((_, i) => {
        const row = Math.floor(i / 3);
        const col = i % 3;
        // Manhattan distance from center
        const dist = Math.abs(row - 1) + Math.abs(col - 1);
        return <div key={i} className="dot" style={{ "--d": dist } as React.CSSProperties} />;
      })}
    </div>
  );
}
