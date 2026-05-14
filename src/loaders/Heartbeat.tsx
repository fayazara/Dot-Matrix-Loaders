import "./Heartbeat.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// Distance from center (1,1): manhattan distance
// Center=0, adjacent=1, corners=2
const distMap = [2, 1, 2, 1, 0, 1, 2, 1, 2];

export default function Heartbeat({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-heartbeat", glow, tone)}>
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="dot" style={{ "--d": distMap[i] } as React.CSSProperties} />
      ))}
    </div>
  );
}
