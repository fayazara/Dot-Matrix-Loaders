import "./Checkerboard.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

export default function Checkerboard({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-checkerboard", glow, tone)}>
      {Array.from({ length: 9 }).map((_, i) => {
        const row = Math.floor(i / 3);
        const col = i % 3;
        const isEven = (row + col) % 2 === 0;
        return <div key={i} className={`dot ${isEven ? "even" : "odd"}`} />;
      })}
    </div>
  );
}
