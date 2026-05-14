import "./Constellation.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// 5x5 Constellation: X-shaped star pattern that twinkles along diagonals.
//
// >  .  .  .  >     indices: 0, 4
// .  >  .  >  .     indices: 6, 8
// .  .  >  .  .     indices: 12 (center)
// .  >  .  >  .     indices: 16, 18
// >  .  .  .  >     indices: 20, 24
//
// Chase order: center outward along all 4 diagonal arms simultaneously
const constellationMap: Record<number, number> = {
  12: 0,
  6: 1, 8: 1, 16: 1, 18: 1,
  0: 2, 4: 2, 20: 2, 24: 2,
};

export default function Constellation({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-constellation", glow, tone)}>
      {Array.from({ length: 25 }).map((_, i) => {
        const isActive = i in constellationMap;
        return (
          <div
            key={i}
            className={`dot ${isActive ? "star" : ""}`}
            style={{ "--d": constellationMap[i] ?? 0 } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
