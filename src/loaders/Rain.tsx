import "./Rain.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

export default function Rain({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-rain", glow, tone)}>
      {Array.from({ length: 9 }).map((_, i) => {
        const row = Math.floor(i / 3);
        const col = i % 3;
        return (
          <div
            key={i}
            className="dot"
            style={{ "--d": row, "--col-offset": col * 0.15 } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
