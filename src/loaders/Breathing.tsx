import "./Breathing.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

export default function Breathing({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-breathing", glow, tone)}>
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="dot" />
      ))}
    </div>
  );
}
