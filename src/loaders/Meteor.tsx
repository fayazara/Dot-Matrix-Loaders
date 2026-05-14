import "./Meteor.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// 5x5 Meteor: diagonal streak falling from top-right to bottom-left.
//
// .  .  .  .  >     index 4
// .  .  .  >  .     index 8
// .  .  >  .  .     index 12
// .  >  .  .  .     index 16
// >  .  .  .  .     index 20
//
// Chase order: top-right fires first, cascading down-left
const meteorMap: Record<number, number> = {
  4: 0,
  8: 1,
  12: 2,
  16: 3,
  20: 4,
};

export default function Meteor({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-meteor", glow, tone)}>
      {Array.from({ length: 25 }).map((_, i) => {
        const isActive = i in meteorMap;
        return (
          <div
            key={i}
            className={`dot ${isActive ? "trail" : ""}`}
            style={{ "--d": meteorMap[i] ?? 0 } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
