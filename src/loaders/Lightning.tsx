import "./Lightning.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// 5x5 Lightning: zigzag bolt shape that fires top to bottom.
//
// .  .  >  .  .     index 2
// .  >  .  .  .     index 6
// .  .  >  .  .     index 12
// .  .  .  >  .     index 18
// .  .  >  .  .     index 22
//
// Sequential top-to-bottom fire
const lightningMap: Record<number, number> = {
  2: 0,
  6: 1,
  12: 2,
  18: 3,
  22: 4,
};

export default function Lightning({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-lightning", glow, tone)}>
      {Array.from({ length: 25 }).map((_, i) => {
        const isActive = i in lightningMap;
        return (
          <div
            key={i}
            className={`dot ${isActive ? "bolt" : ""}`}
            style={{ "--d": lightningMap[i] ?? 0 } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
