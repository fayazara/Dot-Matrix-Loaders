import "./Waveform.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// 5x5 Waveform: columns pulse like an audio equalizer.
// Each column fires sequentially left-to-right, and within each column
// the center row fires first, then rows 1&3, then rows 0&4 (outward from middle).
// This creates a sine-wave-like ripple across columns.
//
// Delay = col * 3 + rowDist (distance from center row)
// col:    0    1    2    3    4
// row0:   2    5    8   11   14
// row1:   1    4    7   10   13
// row2:   0    3    6    9   12   (center row)
// row3:   1    4    7   10   13
// row4:   2    5    8   11   14

export default function Waveform({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-waveform", glow, tone)}>
      {Array.from({ length: 25 }).map((_, i) => {
        const row = Math.floor(i / 5);
        const col = i % 5;
        const rowDist = Math.abs(row - 2);
        const d = col * 3 + rowDist;
        return (
          <div
            key={i}
            className="dot"
            style={{ "--d": d } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
