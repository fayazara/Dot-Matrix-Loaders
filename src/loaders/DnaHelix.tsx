import "./DnaHelix.css";
import { loaderClassName, type LoaderProps } from "./loaderUtils";

// 5x5 DNA double helix — two strands weave across columns.
// Each column is a "slice" of the helix at a different phase.
// Strand A (top strand) and Strand B (bottom strand) cross over.
//
// Col:    0    1    2    3    4
//  A:   row0 row0 row1 row2 row2   (sinusoidal top)
//  B:   row4 row4 row3 row2 row2   (sinusoidal bottom, crosses at col2)
//
// Visual per column:
// col0: A=row0, B=row4  (far apart)
// col1: A=row1, B=row3  (approaching)
// col2: A=row2, B=row2  (crossover — same dot!)
// col3: A=row3, B=row1  (crossed, diverging)
// col4: A=row4, B=row0  (far apart, swapped)
const strandA: Record<number, number> = {
  0: 0, 6: 1, 12: 2, 18: 3, 24: 4,
};
const strandB: Record<number, number> = {
  20: 0, 16: 1, 12: 2, 8: 3, 4: 4,
};

// Merge both strands — index 12 is shared crossover point
const helixMap: Record<number, number> = { ...strandA, ...strandB };

export default function DnaHelix({
  glow = false,
  tone = "dark",
}: LoaderProps = {}) {
  return (
    <div className={loaderClassName("loader-dna-helix", glow, tone)}>
      {Array.from({ length: 25 }).map((_, i) => {
        const isHelix = i in helixMap;
        return (
          <div
            key={i}
            className={`dot ${isHelix ? "strand" : ""}`}
            style={{ "--d": helixMap[i] ?? 0 } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
