import "./Pinwheel.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// Pinwheel: edges rotate clockwise, center stays lit
// Edge order clockwise: 1,2,5,8,7,6,3,0
const edgeOrder = [7, 0, 1, 6, -1, 2, 5, 4, 3];

export default function Pinwheel({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-pinwheel", glow, tone)}>
      {Array.from({ length: 9 }).map((_, i) => (
        <div
          key={i}
          className={`dot ${i === 4 ? "center" : ""}`}
          style={{ "--d": edgeOrder[i] } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
