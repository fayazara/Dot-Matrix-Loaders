import "./ReverseDiagonal.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// Reverse diagonal: bottom-left to top-right
// Delay based on (2 - row) + col, i.e. anti-diagonal index
export default function ReverseDiagonal({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-reverse-diagonal", glow, tone)}>
      {Array.from({ length: 9 }).map((_, i) => {
        const row = Math.floor(i / 3);
        const col = i % 3;
        return (
          <div key={i} className="dot" style={{ "--d": (2 - row) + col } as React.CSSProperties} />
        );
      })}
    </div>
  );
}
