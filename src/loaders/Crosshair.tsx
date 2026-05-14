import "./Crosshair.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// 5x5 Crosshair: plus/cross shape that pulses from center outward along axes.
//
// .  .  >  .  .     index 2
// .  .  >  .  .     index 7
// >  >  >  >  >     indices 10,11,12,13,14
// .  .  >  .  .     index 17
// .  .  >  .  .     index 22
//
// Delay = distance from center along axis
const crosshairMap: Record<number, number> = {
  12: 0,
  7: 1, 11: 1, 13: 1, 17: 1,
  2: 2, 10: 2, 14: 2, 22: 2,
};

export default function Crosshair({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-crosshair", glow, tone)}>
      {Array.from({ length: 25 }).map((_, i) => {
        const isActive = i in crosshairMap;
        return (
          <div
            key={i}
            className={`dot ${isActive ? "axis" : ""}`}
            style={{ "--d": crosshairMap[i] ?? 0 } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
