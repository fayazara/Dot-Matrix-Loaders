import { useState, useMemo, useSyncExternalStore } from "react";
import { Toaster, toast } from "sonner";
import { loaders } from "./loaders/loaderData";

const GAP = 2;
const HEADER_H = 48;

function useWindowSize() {
  const subscribe = (cb: () => void) => {
    window.addEventListener("resize", cb);
    return () => window.removeEventListener("resize", cb);
  };
  const getSnapshot = () => `${window.innerWidth}x${window.innerHeight}`;
  const size = useSyncExternalStore(subscribe, getSnapshot);
  const [w, h] = size.split("x").map(Number);
  return { w, h };
}

function App() {
  const [dark, setDark] = useState(true);
  const [glow, setGlow] = useState(true);
  const { w, h } = useWindowSize();

  const { cols, rows } = useMemo(() => {
    const n = loaders.length;
    const availH = h - HEADER_H;

    // Try every valid column count. For each, compute the cell size
    // constrained by both axes, pick the layout that maximizes cell size.
    let bestCols = 1;
    let bestSize = 0;

    for (let c = 1; c <= n; c++) {
      const r = Math.ceil(n / c);
      const cellW = (w - GAP * (c + 1)) / c;
      const cellH = (availH - GAP * (r + 1)) / r;
      const cell = Math.min(cellW, cellH);
      if (cell <= 0) break;
      if (cell >= bestSize) {
        bestSize = cell;
        bestCols = c;
      }
    }

    return { cols: bestCols, rows: Math.ceil(n / bestCols) };
  }, [w, h]);

  const handleCopy = async (code: string) => {
    await navigator.clipboard.writeText(code);
    toast("Code copied to clipboard");
  };

  return (
    <>
      <Toaster theme={dark ? "dark" : "light"} />
      <div
        className={`h-dvh overflow-hidden transition-colors duration-300 flex flex-col ${
          dark ? "bg-neutral-900" : "bg-neutral-200"
        }`}
      >
        <header
          className="shrink-0 flex items-center justify-between gap-4 overflow-hidden px-4"
          style={{ height: HEADER_H }}
        >
          <h1
            className={`min-w-0 truncate ${dark ? "text-white" : "text-black"}`}
          >
            Dot Matrix Loaders
          </h1>
          <div className="flex shrink-0 items-center gap-3">
            <button
              onClick={() => setGlow((current) => !current)}
              className={`w-8 h-8 grid place-items-center text-sm cursor-pointer transition-opacity ${
                dark ? "text-white" : "text-black"
              } ${glow ? "opacity-100" : "opacity-50"}`}
              title={glow ? "Turn off glow" : "Turn on glow"}
            >
              {glow ? "✦" : "✧"}
            </button>
            <button
              onClick={() => setDark((c) => !c)}
              className={`w-8 h-8 grid place-items-center text-sm cursor-pointer opacity-70 hover:opacity-100 transition-opacity ${
                dark ? "text-white" : "text-black"
              }`}
              title={dark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {dark ? "☀" : "●"}
            </button>
          </div>
        </header>

        <div
          className="flex-1 min-h-0"
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            gridTemplateRows: `repeat(${rows}, 1fr)`,
            gap: GAP,
            padding: GAP,
          }}
        >
          {loaders.map(({ name, component: Loader, code }) => (
            <div
              key={name}
              className={`group relative grid place-items-center cursor-pointer overflow-hidden transition-colors duration-300 ${
                dark
                  ? "bg-black text-white hover:bg-neutral-800"
                  : "bg-white text-black hover:bg-neutral-100"
              }`}
              onClick={() => handleCopy(code)}
            >
              <Loader glow={glow} tone={dark ? "dark" : "light"} />
              <span
                className={`absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] whitespace-nowrap opacity-0 translate-y-2 transition-all duration-200 group-hover:opacity-70 group-hover:translate-y-0 ${
                  dark ? "text-white" : "text-black"
                }`}
              >
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
