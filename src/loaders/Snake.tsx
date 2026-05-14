import "./Snake.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// Snake path: row0 L-R, row1 R-L, row2 L-R
// 0,1,2,5,4,3,6,7,8
const snakeOrder = [0, 1, 2, 5, 4, 3, 6, 7, 8];

export default function Snake({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-snake", glow, tone)}>
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="dot" style={{ "--d": snakeOrder.indexOf(i) } as React.CSSProperties} />
      ))}
    </div>
  );
}
