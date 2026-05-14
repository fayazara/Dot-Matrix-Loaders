import "./DiagonalWave.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

export default function DiagonalWave({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-diagonal-wave", glow, tone)}>
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="dot" style={{ "--d": Math.floor(i / 3) + (i % 3) } as React.CSSProperties} />
      ))}
    </div>
  );
}
