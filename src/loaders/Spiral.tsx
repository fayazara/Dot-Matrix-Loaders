import "./Spiral.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// Clockwise spiral order: 0,1,2,5,8,7,6,3,4
const spiralOrder = [0, 1, 2, 5, 8, 7, 6, 3, 4];

export default function Spiral({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-spiral", glow, tone)}>
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="dot" style={{ "--d": spiralOrder.indexOf(i) } as React.CSSProperties} />
      ))}
    </div>
  );
}
