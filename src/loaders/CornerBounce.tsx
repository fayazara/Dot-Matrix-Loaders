import "./CornerBounce.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// Corners: 0(TL), 2(TR), 8(BR), 6(BL) — bounce order
const cornerOrder: Record<number, number> = { 0: 0, 2: 1, 8: 2, 6: 3 };

export default function CornerBounce({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-corner-bounce", glow, tone)}>
      {Array.from({ length: 9 }).map((_, i) => {
        const isCorner = i in cornerOrder;
        return (
          <div
            key={i}
            className={`dot ${isCorner ? "corner" : ""}`}
            style={{ "--d": cornerOrder[i] ?? 0 } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
