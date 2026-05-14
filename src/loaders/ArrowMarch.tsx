import "./ArrowMarch.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";


// 5x5 right-pointing arrow:
// . . > . .     index 2
// . . . > .     index 8
// > > > > >     index 10,11,12,13,14
// . . . > .     index 18
// . . > . .     index 22
//
// Sequential chase order: column bands sweep left to right so the
// arrowhead lights up like a neon sign chasing toward the tip.
const chaseDelay: Record<number, number> = {
  10: 0, 11: 1, 12: 2, 13: 3, 14: 4,
  8: 3, 2: 2,
  18: 3, 22: 2,
};

export default function ArrowMarch({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-arrow-march", glow, tone)}>
      {Array.from({ length: 25 }).map((_, i) => {
        const isArrow = i in chaseDelay;
        return (
          <div
            key={i}
            className={`dot ${isArrow ? "arrow" : ""}`}
            style={{ "--d": chaseDelay[i] ?? 0 } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
